// The Worker's entry point: answers public pages from saved copies (see lib/page-cache.ts) and passes the rest to Next.js.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- the file exists only after a build, so expect-error would fail half the time
// @ts-ignore -- created by the OpenNext build
import app from "../.open-next/worker.js";
import { CONTENT_VERSION, isPublicPage } from "./lib/page-cache";

type Env = CloudflareEnv;
type Ctx = { waitUntil(promise: Promise<unknown>): void };
const next = app as { fetch(request: Request, env: Env, ctx: Ctx): Promise<Response> };

const RENDER = "x-page-render"; // marks our own request for a fresh page
const RSC_HEADERS = ["next-router-state-tree", "next-router-prefetch", "next-router-segment-prefetch", "next-url"];
const KEEP_SECONDS = 6 * 60 * 60; // also how late an article with a future publish date can appear

const worker = {
  async fetch(request: Request, env: Env, ctx: Ctx): Promise<Response> {
    const url = new URL(request.url);
    const version = env.CF_VERSION_METADATA.id;

    if (request.headers.has(RENDER)) {
      const page = await next.fetch(request, env, ctx);
      const headers = new Headers(page.headers);
      headers.set(RENDER, version);
      return new Response(page.body, { status: page.status, headers });
    }
    if (!isPublicPage(request.method, url, request.headers.get("cookie"))) return next.fetch(request, env, ctx);

    const saved = `${version}:${(await env.PHOTOS.get(CONTENT_VERSION)) ?? 0}`;

    // Moving between pages inside the site. The answer depends on these headers, so they are part of the key and
    // nothing else is passed on: ?_rsc= holds a hash of them, but OpenNext doesn't check it.
    if (request.headers.has("rsc")) {
      const copies = (caches as unknown as { default: Cache }).default;
      const headers = new Headers({ rsc: "1" });
      for (const name of RSC_HEADERS) {
        const value = request.headers.get(name);
        if (value !== null) headers.set(name, value);
      }
      const key = new URL(url.origin + url.pathname);
      key.searchParams.set("saved", saved);
      key.searchParams.set("for", await sha256(JSON.stringify([...headers])));
      const copy = await copies.match(key);
      if (copy) return forVisitor(copy);
      const page = await render(new Request(url, { headers }), env, ctx);
      if (!canSave(page, version)) return forVisitor(page, page.headers.get("cache-control"));
      const save = forVisitor(page.clone());
      save.headers.set("cache-control", `max-age=${KEEP_SECONDS}`);
      ctx.waitUntil(copies.put(key, save).catch(() => {}));
      return forVisitor(page);
    }

    const key = `page:${saved}:${url.pathname}`;
    const copy = await env.PHOTOS.get(key, "stream");
    if (copy) return html(copy);
    // Without ?query=, which Next.js would write into the page.
    const page = await render(new Request(url.origin + url.pathname, { headers: { accept: "text/html" } }), env, ctx);
    if (!canSave(page, version)) return forVisitor(page, page.headers.get("cache-control"));
    const body = await page.arrayBuffer();
    // Saving can fail once the free plan's 1,000 writes a day are used up; the visitor still gets the page.
    ctx.waitUntil(env.PHOTOS.put(key, body, { expirationTtl: KEEP_SECONDS }).catch(() => {}));
    return html(body);
  },
};
export default worker;

async function sha256(text: string) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Builds the page in a separate Worker call with its own CPU allowance, so a call that runs out can be tried again. */
async function render(request: Request, env: Env, ctx: Ctx) {
  request.headers.set(RENDER, "1");
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const page = await env.WORKER_SELF_REFERENCE.fetch(request.clone());
      if (page.status < 500) return page;
    } catch {}
  }
  return next.fetch(request, env, ctx);
}

// While a deploy rolls out, the other version may have built the page; its scripts won't exist for long.
const canSave = (page: Response, version: string) => page.status === 200 && page.headers.get(RENDER) === version && !page.headers.has("set-cookie");

const REVALIDATE = "public, max-age=0, must-revalidate";
const html = (body: ReadableStream | ArrayBuffer) => new Response(body as BodyInit, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": REVALIDATE } });

function forVisitor(page: Response, cacheControl: string | null = REVALIDATE) {
  const headers = new Headers(page.headers);
  // Payload's colour-scheme headers make browsers load every page twice; only /admin needs them.
  for (const name of [RENDER, "accept-ch", "critical-ch", "vary"]) headers.delete(name);
  headers.set("cache-control", cacheControl ?? "no-store");
  return new Response(page.body, { status: page.status, headers });
}
