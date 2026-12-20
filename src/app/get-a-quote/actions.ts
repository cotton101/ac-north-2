"use server";

export type QuoteState = {
  status: "idle" | "error" | "sent";
  message?: string;
  /** What the visitor typed, so a failed send doesn't empty the form. */
  values?: Record<string, string>;
};

const FIELDS = ["name", "business", "email", "phone", "trade", "town", "website", "message"] as const;
type Field = (typeof FIELDS)[number];

const LABELS: Record<Field, string> = {
  name: "Name",
  business: "Business",
  email: "Email",
  phone: "Phone",
  trade: "Trade",
  town: "Town or area",
  website: "Website",
  message: "Anything else",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Quote requests are emailed through Resend (https://resend.com). Two settings are
 * needed, in Vercel's environment variables and in .env.local for local testing:
 *   RESEND_API_KEY  – an API key from the Resend dashboard
 *   QUOTE_TO_EMAIL  – the address quote requests are sent to
 * Optional: QUOTE_FROM_EMAIL, a sender on a domain verified in Resend. Without it,
 * Resend's test sender is used, which can only deliver to the Resend account's own address.
 */
async function sendEmail(values: Record<Field, string>) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  if (!key || !to) return "not-configured" as const;

  const from = process.env.QUOTE_FROM_EMAIL || "AC North website <onboarding@resend.dev>";
  const text = FIELDS.map((f) => `${LABELS[f]}: ${values[f] || "—"}`).join("\n");
  const subject = `Quote request: ${values.business} (${values.trade}, ${values.town})`.replace(/[\r\n]+/g, " ");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: values.email, subject, text }),
  });
  if (!res.ok) {
    console.error("Quote email failed", res.status, await res.text().catch(() => ""));
    return "failed" as const;
  }
  return "sent" as const;
}

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const values = Object.fromEntries(
    FIELDS.map((f) => [f, String(formData.get(f) ?? "").trim().slice(0, 2000)]),
  ) as Record<Field, string>;

  // A hidden field people never see; bots fill it in.
  if (String(formData.get("company_url") ?? "")) return { status: "sent" };

  if (!values.name || !values.business || !values.trade || !values.town) {
    return { status: "error", message: "Please fill in your name, business, trade and town.", values };
  }
  if (!EMAIL.test(values.email)) {
    return { status: "error", message: "Please enter a valid email address.", values };
  }

  const result = await sendEmail(values).catch((err) => {
    console.error("Quote email failed", err);
    return "failed" as const;
  });

  if (result === "sent") return { status: "sent" };
  if (result === "not-configured") {
    return { status: "error", message: "Quote requests are not switched on yet. Please try again soon.", values };
  }
  return { status: "error", message: "Sorry, your request could not be sent. Please try again.", values };
}
