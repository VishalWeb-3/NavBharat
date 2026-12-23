// Public pages look the same for every visitor, so the Worker saves each one and sends the copy.
// Building a page for every view went over Cloudflare's free CPU limit (error 1102).

/** KV key that changes whenever staff save website content, which retires every saved page. */
export const CONTENT_VERSION = "content-version";

/** True when a request may be answered with a saved copy. */
export function isPublicPage(method: string, url: URL, cookie: string | null) {
  if (method !== "GET" || url.hostname.startsWith("www.")) return false; // www redirects to the main address
  if (/^\/(admin|api|_next|cdn-cgi)(\/|$)/.test(url.pathname) || /\.[^/]*$/.test(url.pathname)) return false;
  // These two send a logged-in student to the dashboard instead.
  return !(/^\/(login|register)\/?$/.test(url.pathname) && /(^|;\s*)student-token=/.test(cookie ?? ""));
}
