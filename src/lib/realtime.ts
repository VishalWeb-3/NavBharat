// Cloudflare RealtimeKit: the video rooms for live classes. Video goes straight between browsers and Cloudflare, not through this Worker.
const ACCOUNT_ID = "0d6fcfde46680d7276d1f7b5ec6d2267"; // same as wrangler.jsonc

async function call<T>(path: string, body: object): Promise<T> {
  const { REALTIME_APP_ID, REALTIME_API_TOKEN } = process.env;
  if (!REALTIME_APP_ID || !REALTIME_API_TOKEN) throw new Error("REALTIME_APP_ID or REALTIME_API_TOKEN is not set");
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/realtime/kit/${REALTIME_APP_ID}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${REALTIME_API_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`RealtimeKit answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return ((await res.json()) as { data: T }).data;
}

export const createRoom = async () => (await call<{ id: string }>("/meetings", {})).id;

/** A pass for one person to enter one room until `closes`. Presenters teach; viewers watch and can raise a hand. */
export const roomPass = async (room: string, person: { id: string; name: string; teaches: boolean }, closes: number) =>
  (
    await call<{ token: string }>(`/meetings/${room}/participants`, {
      name: person.name,
      preset_name: person.teaches ? "webinar_presenter" : "webinar_viewer",
      // A new id per join, so coming back after a dropped connection always works.
      custom_participant_id: `${person.id}-${crypto.randomUUID()}`,
      token: { expires_on: new Date(closes).toISOString() },
    })
  ).token;
