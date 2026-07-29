"use client";

import { useState } from "react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";
import { Input, Textarea, Label } from "@/components/ui/input";
import { contactSchema } from "@/lib/validation";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Accessible, validated, rate-limit-friendly contact form. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  // CF's Turnstile auto-populates a hidden input named `cf-turnstile-response`
  // inside its iframe — we also track it in state so we can include it explicitly.
  const [turnstileToken, setTurnstileToken] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form) as Record<string, string>;

    // Include Turnstile token if a widget rendered. Server will skip verify
    // when TURNSTILE_SKIP=true or when no site key was configured.
    if (TURNSTILE_SITE_KEY && turnstileToken) {
      data["cf-turnstile-response"] = turnstileToken;
    }

    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        fieldErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        // Surface a rate-limit cue specifically — helps the legitimate user
        // understand what happened if they hit it.
        if (res.status === 429) {
          setErrors({ _form: body?.error ?? "Too many requests. Please wait a minute." });
        } else {
          setErrors({ _form: body?.error ?? "Request failed" });
        }
        throw new Error("Request failed");
      }
      setStatus("success");
      setTurnstileToken("");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="grid min-h-80 place-items-center rounded-xl border border-border bg-surface p-8 text-center">
        <div>
          <p className="font-display text-2xl font-semibold text-heading">Thank you.</p>
          <p className="mt-2 text-muted">We&apos;ll be in touch within one business day.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 md:p-8"
    >
      <Field id="name" label="Your name" error={errors.name}>
        <Input
          id="name"
          name="name"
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
          autoComplete="tel"
          placeholder="+91 98765 43210"
        />
      </Field>

      <Field id="message" label="Your project" error={errors.message}>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="What are you building?"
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
      {TURNSTILE_SITE_KEY ? (
        <Turnstile
          siteKey={TURNSTILE_SITE_KEY}
          onSuccess={(token) => setTurnstileToken(token)}
          onError={() => setTurnstileToken("")}
          onExpire={() => setTurnstileToken("")}
          options={{ theme: "dark", size: "flexible" }}
          className="mx-auto"
        />
      ) : (
        <p className="text-center text-[0.7rem] uppercase tracking-widest text-muted/60">
          Spam protection disabled (no TURNSTILE_SITE_KEY)
        </p>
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
            {errors._form ?? "Something went wrong. Email us at hello@veniaro.com."}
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
        <p id={`${id}-error`} className="mt-1.5 text-[0.78rem] text-[var(--vn-danger)]">
          {error}
        </p>
      )}
    </div>
  );
}