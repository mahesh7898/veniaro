"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Copy, Mail, MessageCircle, Pencil } from "lucide-react";
import { Input, Textarea } from "@/components/ui/input";
import { SERVICES, type ServiceId } from "@/constants/services";
import { SITE } from "@/constants/site";
import { leadSchema } from "@/lib/assistant/lead";
import { ASSISTANT_EMAIL, type ChatMode, type Lead } from "@/lib/assistant/types";
import { resolveIcon } from "@/lib/icons";
import styles from "./lead.module.css";

interface Props {
  service?: ServiceId;
  mode: ChatMode;
  onCancel: () => void;
  onActivity: (state: "idle" | "working" | "happy" | "listening" | "error") => void;
  submit: (lead: Lead, requestId: string) => Promise<{ submitted: true } | { simulated: true }>;
  onContact: () => void;
}

interface Question {
  key: Exclude<keyof Lead, "service">;
  label: string;
  prompt: string;
  hint: string;
  limit: number;
  optional?: boolean;
  autoComplete?: string;
}

const questions: Question[] = [
  {
    key: "requirements", label: "Project requirements", limit: 1200,
    prompt: "What should your project help people do?",
    hint: "A few words about who will use it and the task they need to complete are enough.",
  },
  {
    key: "budget", label: "Budget", limit: 100, optional: true,
    prompt: "Do you have a budget in mind?",
    hint: "A rough range with your currency helps the team decide what to include first.",
  },
  {
    key: "timeline", label: "Timeline", limit: 100, optional: true,
    prompt: "When would you like to launch?",
    hint: "You can give a target month or mention a deadline that matters to you.",
  },
  {
    key: "name", label: "Name", limit: 80, autoComplete: "name",
    prompt: "What’s your name?",
    hint: "You’ll review your details before sharing them with the team.",
  },
  {
    key: "company", label: "Company", limit: 120, optional: true, autoComplete: "organization",
    prompt: "Which business is this for?",
    hint: "You can skip this for a personal project.",
  },
  {
    key: "contact", label: "Email or WhatsApp", limit: 254,
    prompt: "How can the team reach you?",
    hint: "Enter your email or a WhatsApp number including the country code.",
  },
];

const reviewStep = questions.length + 1;
const options = [...SERVICES, { id: "general", name: "Help me choose", icon: "sparkles" } as const];

export function LeadQualification({ service, mode, onCancel, onActivity, submit, onContact }: Props) {
  const [draft, setDraft] = useState<Lead>({
    service: service ?? "general", requirements: "", name: "", contact: "",
  });
  const [step, setStep] = useState(0);
  const [editing, setEditing] = useState(false);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [status, setStatus] = useState<"draft" | "sending" | "submitted" | "simulated">("draft");
  const requestId = useRef<string | null>(null);
  const section = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const question = questions[step - 1];
  const Control = question?.key === "requirements" ? Textarea : Input;
  const selected = SERVICES.find((item) => item.id === draft.service);
  const fields = [
    { label: "Service", value: selected?.name ?? "General enquiry" },
    ...questions.map(({ label, key }) => ({ label, value: draft[key] })),
  ];
  const sending = status === "sending";
  const done = status === "submitted" || status === "simulated";

  useEffect(() => {
    if (section.current) section.current.scrollTop = 0;
    title.current?.focus({ preventScroll: true });
  }, [step, done]);

  function navigate(next: number, edit = false) {
    setError("");
    setCopyStatus("");
    setStep(next);
    setEditing(edit);
    setConsent(false);
    onActivity("idle");
  }

  function save(value: string | undefined) {
    const key = question?.key ?? "service";
    const result = leadSchema.shape[key].safeParse(value);
    if (!result.success) {
      setError(result.error.issues[0].message);
      section.current?.querySelector<HTMLElement>("[name=answer]")?.focus();
      return;
    }
    if (draft[key] !== result.data) requestId.current = null;
    setDraft({ ...draft, [key]: result.data || undefined });
    navigate(editing ? reviewStep : step + 1);
  }

  function answer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    save(String(new FormData(event.currentTarget).get("answer") ?? ""));
  }

  async function send() {
    if (sending || !consent || mode === "unavailable") return;
    setStatus("sending");
    setError("");
    onActivity("working");
    try {
      // A retry of an unconfirmed delivery must use the same idempotency key.
      requestId.current ??= crypto.randomUUID();
      const response = await submit(draft, requestId.current);
      if (!section.current) return;
      if (mode === "configured" && "submitted" in response && response.submitted === true) {
        setStatus("submitted");
      } else if (mode === "mock" && "simulated" in response && response.simulated === true) {
        setStatus("simulated");
      } else {
        throw new Error("Missing delivery confirmation");
      }
      onActivity("happy");
    } catch {
      if (!section.current) return;
      setError("I couldn’t confirm delivery. Retry or share the brief directly with the team.");
      setStatus("draft");
      onActivity("error");
    }
  }

  async function copyBrief() {
    const text = fields.filter(({ value }) => value).map(({ label, value }) => label + " — " + value);
    try {
      await navigator.clipboard.writeText(text.join("\n"));
      setCopyStatus("Brief copied. Paste it in your preferred channel.");
    } catch {
      setCopyStatus("Select the details above to copy them manually.");
    }
  }

  let heading = question?.prompt ?? "Review your project brief";
  if (step === 0) heading = "What would you like to build?";
  if (status === "submitted") heading = "Your brief has been sent.";
  if (status === "simulated") heading = "Demo complete. Your brief stayed in test mode.";

  const backToChat = done || (step === 0 && !editing);
  const submitLabel = mode === "mock" ? "Test submission" : "Submit requirements";

  return (
    <div ref={section} className={styles.flow}>
      <div className={styles.nav}>
        <button type="button" disabled={sending} onClick={() => {
          if (backToChat) onCancel();
          else navigate(editing ? reviewStep : step - 1);
        }}>
          <ArrowLeft size={16} aria-hidden />
          {backToChat ? "Back to chat" : editing ? "Cancel edit" : "Back"}
        </button>
        {!done && step > 0 && <button type="button" disabled={sending} onClick={onCancel}>Discard brief</button>}
      </div>
      {!done && step !== reviewStep && (
        <p className={styles.progress}>Project brief · {editing ? "Edit" : `${step + 1} of ${reviewStep}`}</p>
      )}
      <h3 ref={title} tabIndex={-1} className={styles.heading}>{heading}</h3>

      {!done && step === 0 && (
        <>
          <p>Choose the closest match. I’ll help you prepare a brief for a quote.</p>
          <div className={styles.options}>
            {options.map(({ id, name, icon }) => {
              const Icon = resolveIcon(icon);
              return (
                <button key={id} type="button" onClick={() => save(id)}
                  data-selected={draft.service === id && (editing || !!service)}>
                  <Icon aria-hidden size={17} />
                  {name}
                  <ChevronRight aria-hidden size={16} />
                </button>
              );
            })}
          </div>
        </>
      )}

      {question && (
        <form key={question.key} onSubmit={answer}>
          <p id="lead-hint">{question.key === "requirements" && selected ? selected.description : question.hint}</p>
          <label className={styles.label} htmlFor="lead-answer">
            {question.label}{question.optional && " (optional)"}
          </label>
          <Control
            id="lead-answer"
            name="answer"
            maxLength={question.limit}
            defaultValue={draft[question.key] ?? ""}
            autoComplete={question.autoComplete ?? "off"}
            aria-required={!question.optional}
            aria-invalid={!!error}
            aria-describedby={error ? "lead-hint lead-error" : "lead-hint"}
            className={styles.control}
            onChange={() => {
              setError("");
              onActivity("listening");
            }}
            onBlur={() => onActivity("idle")}
          />
          {error && <p role="alert" id="lead-error" className={styles.error}>{error}</p>}
          <div className={styles.row}>
            {question.optional && <button type="button" onClick={() => save(undefined)}>Skip</button>}
            <button className={styles.primary} type="submit">
              {editing ? "Save changes" : step === questions.length ? "Review brief" : "Continue"}
              <ArrowRight aria-hidden size={16} />
            </button>
          </div>
        </form>
      )}

      {!done && step === reviewStep && (
        <>
          <dl className={styles.summary}>
            {fields.map(({ label, value }, index) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value || "Skipped"}</dd>
                <dd>
                  <button type="button" disabled={sending} aria-label={`Edit ${label}`} onClick={() => navigate(index, true)}>
                    <Pencil size={15} aria-hidden />
                  </button>
                </dd>
              </div>
            ))}
          </dl>
          {mode === "unavailable" ? (
            <p>Direct submission is offline. Copy your brief and paste it into a message to Veniaro.</p>
          ) : (
            <>
              <label className={styles.consent}>
                <input type="checkbox" checked={consent} disabled={sending} onChange={(e) => setConsent(e.target.checked)} />
                {mode === "mock"
                  ? "I agree to test this brief with the demo server using sample details."
                  : "I agree to share this brief with Veniaro so the team can contact me about my project."}
              </label>
              {error && <p role="alert" className={styles.error}>{error}</p>}
              <button type="button" className={styles.primary} onClick={send} disabled={!consent || sending} aria-live="polite">
                {sending ? "Sending…" : error ? "Retry" : submitLabel}
                <Check aria-hidden size={16} />
              </button>
            </>
          )}
          <button type="button" className={styles.copy} onClick={copyBrief}>
            <Copy aria-hidden size={15} />Copy brief
          </button>
          <p role="status">{copyStatus}</p>
        </>
      )}

      {step === reviewStep && (
        <div className={styles.contact}>
          <button type="button" onClick={onContact} disabled={sending}>Request a consultation</button>
          <a href={SITE.whatsapp} target="_blank" rel="noreferrer"><MessageCircle aria-hidden size={16} />WhatsApp</a>
          <a href={`mailto:${ASSISTANT_EMAIL}`}><Mail aria-hidden size={16} />Email</a>
        </div>
      )}
    </div>
  );
}
