import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

/**
 * Contact endpoint. Validates server-side, rejects honeypot hits, then
 * delivers the message. Wire up Resend (or your provider) where marked.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  // Honeypot filled → silently accept without processing.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, phone, message } = parsed.data;

  try {
    // --- Delivery (example: Resend) -------------------------------------
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "Veniaro <hello@veniaro.com>",
    //   to: process.env.CONTACT_TO_EMAIL!,
    //   replyTo: email,
    //   subject: `New enquiry from ${name}`,
    //   text: `${name} (${email}, ${phone ?? "no phone"})\n\n${message}`,
    // });
    void name; void email; void phone; void message;

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Delivery failed" }, { status: 500 });
  }
}
