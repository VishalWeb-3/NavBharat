/** Sends one plain-text email via Resend. Plain text, so form input can't inject HTML. */
async function sendEmail(to: string[], subject: string, text: string) {
  const { RESEND_API_KEY, EMAIL_FROM } = process.env;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    // onboarding@resend.dev only delivers to the Resend account's own email; set EMAIL_FROM once a domain is verified.
    body: JSON.stringify({ from: EMAIL_FROM || "Nav Bharat Gurukul <onboarding@resend.dev>", to, subject, text }),
  });
  if (!res.ok) console.error("Email failed", res.status, await res.text());
}

/** Emails the admissions team. */
export async function notifyAdmissions(subject: string, lines: [label: string, value?: string | number | null][], adminUrl: string) {
  const { RESEND_API_KEY, ADMISSIONS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ADMISSIONS_EMAIL) return console.warn("Admissions email skipped: RESEND_API_KEY or ADMISSIONS_EMAIL not set");
  const text = `${lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nOpen in admin: ${adminUrl}\n`;
  await sendEmail(ADMISSIONS_EMAIL.split(",").map((e) => e.trim()), subject, text);
}

/** Emails a parent or student. Does nothing until EMAIL_FROM is set, because Resend refuses these before the domain is verified. */
export async function emailFamily(to: string, subject: string, text: string) {
  const { RESEND_API_KEY, EMAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !EMAIL_FROM) return console.warn("Family email skipped: RESEND_API_KEY or EMAIL_FROM not set");
  await sendEmail([to], subject, text);
}
