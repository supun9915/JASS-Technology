// Form delivery via Formspree (https://formspree.io).
// Replace the endpoint below with your own form's URL (Formspree dashboard > your form > Integration).
// Until a real endpoint is set, submissions are NOT sent and the user sees an error instead of a false confirmation.
export const FORM_ENDPOINT = "https://formspree.io/f/xxxxxxx";

export interface Inquiry {
  kind: "quote" | "contact" | "product";
  name: string;
  company?: string;
  email: string;
  phone?: string;
  country?: string;
  product?: string;
  quantity?: string;
  message?: string;
  /** Honeypot: real visitors never fill this in. Bots usually do. */
  website?: string;
}

const isConfigured = () => /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(FORM_ENDPOINT) && !FORM_ENDPOINT.endsWith("/xxxxxxx");

export async function submitInquiry(data: Inquiry): Promise<void> {
  // Honeypot filled: pretend success so bots learn nothing, but send nothing.
  if (data.website) return;
  if (!isConfigured()) throw new Error("Form delivery is not configured.");

  const { website: _ignored, ...fields } = data;
  void _ignored;
  const body: Record<string, string> = { _subject: `Jass Technology website: ${data.kind} inquiry from ${data.name}` };
  for (const [k, v] of Object.entries(fields)) if (v) body[k] = v;

  let res: Response;
  try {
    res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Network error.");
  }
  if (!res.ok) throw new Error(`Delivery failed (${res.status}).`);
}
