"use client";

import { useRef, useState } from "react";
import { SERVICES, type ServiceId } from "@/constants/services";
import { SITE } from "@/constants/site";
import { useServiceInterest } from "./service-interest";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { Input, Textarea, Label } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Accessible, validated, rate-limit-friendly contact form. */
export function ContactForm() {
  const { service, setService } = useServiceInterest();
  const widget = useRef<TurnstileInstance>(undefined);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  // CF's Turnstile auto-populates a hidden input named `cf-turnstile-response`
  // inside its iframe — we also track it in state so we can include it explicitly.
  const [turnstileToken, setTurnstileToken] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setErrors({});
    setStatus("submitting");

    try {
      // Only fetch the validation library for visitors who submit the form.
      const { contactSchema } = await import("@/lib/validation");
      const parsed = contactSchema.safeParse({
        ...data,
        "cf-turnstile-response": turnstileToken,
      });
      if (!parsed.success) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          fieldErrors[String(issue.path[0])] ??= issue.message;
        }
        setErrors(fieldErrors);
        setStatus("idle");
        const first = form.elements.namedItem(Object.keys(fieldErrors)[0]);
        if (first instanceof HTMLElement) first.focus();
        return;
      }
      if (TURNSTILE_SITE_KEY && !turnstileToken) {
        setStatus("error");
        setErrors({ _form: "Please complete the spam check and try again." });
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        if (res.status === 429 || res.status === 403) {
          setErrors({ _form: body?.error });
        }
        throw new Error("Request failed");
      }
      setStatus("success");
      setTurnstileToken("");
      setService("");
      form.reset();
    } catch {
      // A token can only be used once, even when delivery subsequently fails.
      setTurnstileToken("");
      widget.current?.reset();
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="grid min-h-80 place-items-center rounded-xl border border-border bg-surface p-8 text-center">
        <div>
          <p className="font-display text-2xl font-semibold text-heading">Thank you.</p>
          <p className="mt-2 text-muted">We&apos;ll be in touch within one business day.</p>
          <button type="button" className="mt-5 text-violet-bright underline" onClick={() => setStatus("idle")}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      method="post"
      action="/api/contact"
      onSubmit={onSubmit}
      noValidate
      className="flex min-w-0 flex-col gap-5 rounded-xl border border-border bg-surface p-6 md:p-8"
    >
      <Field id="service" label="Service of interest" error={errors.service}>
        <select
          aria-invalid={!!errors.service}
          aria-describedby={errors.service ? "service-error" : undefined}
          id="service"
          name="service"
          value={service}
          onChange={(event) => setService(event.target.value as ServiceId | "")}
          className="w-full rounded-md border border-border bg-surface-2 px-4 py-3 text-base text-heading"
        >
          <option value="">General enquiry / unsure</option>
          {SERVICES.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </Field>

      <Field id="name" label="Your name" error={errors.name}>
        <Input
          id="name"
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Jane Doe"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </Field>

      <Field id="email" label="Email address" error={errors.email}>
        <Input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="jane@company.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </Field>

      <Field id="phone" label="Phone (optional)" error={errors.phone}>
        <Input
          id="phone"
          name="phone"
          type="tel"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          maxLength={40}
          autoComplete="tel"
          placeholder="+91 98765 43210"
        />
      </Field>

      <Field id="message" label="Your project" error={errors.message}>
        <Textarea
          id="message"
          name="message"
          required
          maxLength={5000}
          rows={4}
          placeholder={
            service === "apps"
              ? "Who will use the app and what should they be able to do?"
              : service === "voice"
                ? "What kinds of calls should your AI agent make or answer?"
                : "What are you building?"
          }
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
      </Field>

      {/* Honeypot: visually hidden, ignored by humans. */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Turnstile widget. Hidden when no site key configured (dev fallback). */}
      {TURNSTILE_SITE_KEY && (
        <Turnstile
          ref={widget}
          siteKey={TURNSTILE_SITE_KEY}
          onSuccess={(token) => setTurnstileToken(token)}
          onError={() => setTurnstileToken("")}
          onExpire={() => setTurnstileToken("")}
          options={{ theme: "dark", size: "flexible" }}
          className="mx-auto"
        />
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        data-cursor="hover"
        className={cn(
          "mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-[image:var(--vn-grad-brand)] px-6 py-3.5 font-sans text-[0.9rem] font-medium text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.55)] transition-all hover:brightness-110 disabled:opacity-60",
        )}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send message <ArrowUpRight className="size-4" aria-hidden />
          </>
        )}
      </button>

      <p aria-live="polite" className="min-h-5 text-center text-sm">
        {status === "error" && (
          <span className="text-[var(--vn-danger)]">
            {errors._form || "We couldn’t send your message. Please try again."}{" "}
            You can also <a className="underline" href={`mailto:${SITE.email}`}>email {SITE.email}</a>.
          </span>
        )}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p role="alert" id={`${id}-error`} className="mt-1.5 text-[0.78rem] text-[var(--vn-danger)]">
          {error}
        </p>
      )}
    </div>
  );
}
