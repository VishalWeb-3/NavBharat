"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, opts: { sitekey: string; theme: "light" }) => string; remove: (id: string) => void };
  }
}

// Cloudflare's public "always passes" test key keeps local dev working; production sets the real key at build time.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let loading: Promise<void> | undefined;
const load = () =>
  (loading ??= new Promise((resolve, reject) => {
    const s = Object.assign(document.createElement("script"), { src: SRC, async: true, onload: () => resolve(), onerror: reject });
    document.head.append(s);
  }));

/** Bot check. Renders a hidden `cf-turnstile-response` input inside the surrounding form. Remount (change `key`) to get a fresh token. */
export default function Turnstile() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id: string | undefined;
    let gone = false;
    // The check downloads about 1.5 MB, so it waits until the visitor is near the form.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        load().then(() => {
          if (!gone && ref.current && window.turnstile) id = window.turnstile.render(ref.current, { sitekey: SITE_KEY, theme: "light" });
        });
      },
      { rootMargin: "300px" },
    );
    near.observe(ref.current!);
    return () => {
      gone = true;
      near.disconnect();
      if (id) window.turnstile?.remove(id);
    };
  }, []);
  return <div ref={ref} className="min-h-[65px]" />;
}
