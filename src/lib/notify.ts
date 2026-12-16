/** Emails admissions via Resend. Plain text, so form input can't inject HTML. */
export async function notifyAdmissions(subject: string, lines: [label: string, value?: string | number | null][], adminUrl: string) {
  const { RESEND_API_KEY, ADMISSIONS_EMAIL, EMAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !ADMISSIONS_EMAIL) return console.warn("Admissions email skipped: RESEND_API_KEY or ADMISSIONS_EMAIL not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // onboarding@resend.dev only delivers to the Resend account's own email; set EMAIL_FROM once a domain is verified.
      from: EMAIL_FROM || "Nav Bharat Gurukul <onboarding@resend.dev>",
      to: ADMISSIONS_EMAIL.split(",").map((e) => e.trim()),
      subject,
      text: `${lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nOpen in admin: ${adminUrl}\n`,
    }),
  });
  if (!res.ok) console.error("Admissions email failed", res.status, await res.text());
}
