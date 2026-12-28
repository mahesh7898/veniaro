"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/v2/button";
import {
  ChoiceGroup,
  Field,
  TextArea,
  TextField,
  formErrorClass,
} from "@/components/v2/form-controls";
import { CONTACT_SUCCESS } from "@/constants/contact";
import { SITE } from "@/constants/site";
import { PROJECT_INTERESTS, contactSchema } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * V2 "Start a Project" form.
 *
 * Posts to the same validated, rate-limited `/api/contact` route as the legacy
 * form — only the presentation and the added `interest` field are new. Client
 * validation runs through the shared zod schema so the two layers can never
 * disagree about what a valid enquiry looks like.
 */
export function ProjectForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [interest, setInterest] = useState<string>(PROJECT_INTERESTS[0]);
  // Turnstile injects its own hidden input, but tracking the token in state
  // lets us send it explicitly rather than relying on FormData ordering.
  const [turnstileToken, setTurnstileToken] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setErrors({});

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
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
      setStatus("idle");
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
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        setErrors({
          _form:
            body?.error ??
            (res.status === 429
              ? "Too many requests. Please wait a minute."
              : "Request failed."),
        });
        setStatus("error");
        return;
      }

      form.reset();
      setTurnstileToken("");
      setStatus("success");
    } catch {
      setErrors({ _form: "Network error. Please try again." });
      setStatus("error");
    }
  }

  if (status === "success") {
    return <SuccessPanel />;
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      // Named so it is distinguishable in a screen reader's forms/landmarks
      // list — the page has one form, but "form" on its own tells a visitor
      // nothing about which one they have landed in.
      aria-label="Start a project"
      className="vb-frame flex flex-col gap-6 p-6 md:p-8"
    >
      <Field id="name" label="Your name" error={errors.name}>
        <TextField
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Jane Doe"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </Field>

      <Field id="email" label="Email" error={errors.email}>
        <TextField
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jane@company.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </Field>

      <Field id="phone" label="Phone" optional error={errors.phone}>
        <TextField
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
        />
      </Field>

      <ChoiceGroup
        name="interest"
        legend="What do you need?"
        options={PROJECT_INTERESTS}
        value={interest}
        onChange={setInterest}
      />

      <Field id="message" label="Your project" error={errors.message}>
        <TextArea
          id="message"
          name="message"
          rows={5}
          placeholder="What are you building, and what does it need to do?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
      </Field>

      {/* Honeypot — off-screen, never focusable, ignored by humans. */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {TURNSTILE_SITE_KEY ? (
        <Turnstile
          siteKey={TURNSTILE_SITE_KEY}
          onSuccess={(token: string) => setTurnstileToken(token)}
          onError={() => setTurnstileToken("")}
          onExpire={() => setTurnstileToken("")}
          options={{ theme: "light", size: "flexible" }}
        />
      ) : null}

      <Button type="submit" variant="primary" size="lg" arrow disabled={status === "submitting"}>
        {status === "submitting" ? "Sending" : "Send enquiry"}
      </Button>

      <p aria-live="polite" className="min-h-5 text-center">
        {status === "error" ? (
          <span className={formErrorClass}>
            {errors._form ?? `Something went wrong. Email ${SITE.email}.`}
          </span>
        ) : null}
      </p>
    </form>
  );
}

/**
 * Post-submit confirmation.
 *
 * Its own component because it needs a mount effect, and the form returns early
 * on success. Two things are going on:
 *
 * - The `aria-live` region that reported errors lives inside the `<form>`, which
 *   this replaces — so on success it unmounted along with everything else and
 *   nothing was announced at all. `role="status"` restores that.
 * - The submit button the visitor just pressed also unmounted, dropping focus to
 *   `<body>`. A keyboard or screen-reader visitor was left at the top of the
 *   document with no indication the enquiry had gone anywhere. Focusing the
 *   panel is what actually gets it read; a live region inserted into the DOM at
 *   the same moment as its text is unreliable on its own.
 *
 * `tabIndex={-1}` makes it programmatically focusable without adding a tab stop,
 * and `outline-none` keeps the ring off, since the heading is the confirmation.
 */
function SuccessPanel() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      tabIndex={-1}
      className="vb-frame grid min-h-[22rem] place-items-center p-8 text-center outline-none"
    >
      <div>
        <p className="vb-h3">{CONTACT_SUCCESS.title}</p>
        <p className="vb-lead mt-3 max-w-[38ch]">{CONTACT_SUCCESS.body}</p>
        <p className="vb-label mt-6">
          Prefer WhatsApp?{" "}
          <a
            className="vb-link normal-case tracking-normal"
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SITE.phone}
          </a>
        </p>
      </div>
    </div>
  );
}
