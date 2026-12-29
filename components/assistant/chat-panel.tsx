"use client";

import { memo, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight, FilePenLine, Globe2, LayoutGrid, Mail, MessageCircle, MessagesSquare,
  Minus, RotateCcw, Send, Smartphone, Workflow, X,
} from "lucide-react";
import { SERVICES, type ServiceId } from "@/constants/services";
import { SITE } from "@/constants/site";
import { ASSISTANT_EMAIL, MESSAGE_LIMIT, type ChatAction, type ChatMode, type ChatReply } from "@/lib/assistant/types";
import { ask, checkMode, submitLead, type Turn } from "./chat-client";
import { catalogue, searchServices, team } from "./service-guide";
import { LeadQualification } from "./lead-qualification";
import { RobotMascot, type RobotState } from "./robot-mascot";
import styles from "./panel.module.css";

const introduction = `Hey! I'm Veniaro AI, your digital project assistant.

Whether you're building a website, launching an application or automating your business, I can help you find the right solution.

What are you working on?`;

const choices = [
  { label: "Build a website", icon: Globe2 },
  { label: "Develop an application", icon: Smartphone },
  { label: "Automate my business", icon: Workflow },
  { label: "Explore Veniaro services", icon: LayoutGrid, action: "services" },
  { label: "Get a project quote", icon: FilePenLine, action: "quote" },
  { label: "Talk to the Veniaro team", icon: MessagesSquare, action: "team" },
] as const;

const actionNames: Record<ChatAction, string> = {
  team: "Talk to the team", quote: "Get a project quote", services: "Explore services",
  whatsapp: "WhatsApp", email: "Email", contact: "Request a consultation",
};

function connectionLabel(mode: ChatMode | null, connected: boolean, failed: boolean) {
  if (failed) return "Connection interrupted";
  if (mode === "unavailable") return "Service guide · AI offline";
  if (mode === "mock") return "Development demo · Test replies";
  if (mode === "configured") return connected ? "AI assistant · Connected" : "AI assistant";
  return "Checking connection…";
}

const Conversation = memo(function Conversation({ history }: { history: Turn[] }) {
  return (
    <div role="log" aria-label="Messages" aria-relevant="additions" className={styles.thread}>
      <div className={styles.message}>
        <span className={styles.avatar}><RobotMascot state="idle" faceOnly /></span>
        <p>{introduction}</p>
      </div>
      {history.map(({ role, content }, index) => (
        <div
          className={styles.message} data-user={role === "user"} key={index}
          data-latest={index === history.length - 1 ? "" : undefined}
        >
          {role === "assistant" && <span className={styles.avatar}><RobotMascot state="idle" faceOnly /></span>}
          <p dir="auto"><span className="sr-only">{role === "user" ? "You" : "Veniaro AI"}. </span>{content}</p>
        </div>
      ))}
    </div>
  );
});

type Props = { open: boolean; onHide: (end: boolean) => void };

export default function ChatPanel({ open, onHide }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const keepChat = useRef<HTMLButtonElement>(null);
  const lifetime = useRef<AbortController | null>(null);
  const [sessionId] = useState(() => crypto.randomUUID());
  const [mode, setMode] = useState<ChatMode | null>(null);
  const [connected, setConnected] = useState(false);
  const [checkFailed, setCheckFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [draft, setDraft] = useState("");
  const [history, setHistory] = useState<Turn[]>([]);
  const [reply, setReply] = useState<ChatReply>();
  const [error, setError] = useState("");
  const [activity, setActivity] = useState<RobotState>("greeting");
  const [qualifying, setQualifying] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const pending = activity === "thinking";
  const offline = mode === "unavailable";
  const busy = pending || activity === "working";

  useEffect(() => {
    const controller = new AbortController();
    lifetime.current = controller;
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    checkMode(controller.signal).then(value => {
      if (!controller.signal.aborted) setMode(value);
    }).catch(() => {
      if (!controller.signal.aborted) {
        setCheckFailed(true);
        setActivity("error");
      }
    });
    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    const node = dialog.current!;
    if (!open) return;
    node.showModal();
    title.current?.focus({ preventScroll: true });
    // Keep the composer above the on-screen keyboard on mobile browsers
    // where the visual viewport shrinks but the layout viewport does not.
    const viewport = window.visualViewport;
    const resize = () => {
      if (!viewport) return;
      node.style.setProperty("--visible", viewport.height + "px");
      node.style.setProperty("--keyboard", Math.max(0, innerHeight - viewport.height - viewport.offsetTop) + "px");
    };
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    return () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      node.close();
    };
  }, [open]);

  useEffect(() => {
    if (confirmEnd) keepChat.current?.focus();
  }, [confirmEnd]);

  useEffect(() => {
    if (!["speaking", "greeting", "happy"].includes(activity)) return;
    const timer = window.setTimeout(() => setActivity("idle"), 2100);
    return () => window.clearTimeout(timer);
  }, [activity]);

  useEffect(() => {
    if (!open || qualifying || !log.current) return;
    const node = log.current;
    const latest = node.querySelector<HTMLElement>("[data-latest]");
    node.scrollTop = latest ? Math.min(node.scrollHeight - node.clientHeight, latest.offsetTop - 16) : 0;
  }, [history, error, open, qualifying]);

  function visit(id: "contact" | ServiceId) {
    onHide(false);
    window.location.hash = id;
    document.getElementById(id)?.scrollIntoView();
  }

  function respond(result: ChatReply) {
    setHistory(previous => [...previous, { role: "assistant", content: result.message }]);
    setReply(result);
    setActivity(result.robotState ?? "speaking");
  }

  async function send(text: string, retry = false) {
    const message = text.trim();
    if (!mode || !message || busy) return;
    setError("");
    setReply(undefined);
    if (!retry) {
      setDraft("");
      setHistory(previous => [...previous, { role: "user", content: message }]);
    }
    if (offline) {
      respond(searchServices(message));
      return;
    }
    setActivity("thinking");
    const signal = lifetime.current!.signal;
    try {
      const result = await ask(sessionId, message, retry ? history.slice(0, -1) : history, signal);
      if (signal.aborted) return;
      setConnected(true);
      respond(result);
    } catch (reason) {
      if (signal.aborted) return;
      setConnected(false);
      setError(reason instanceof Error && reason.message.startsWith("Too many")
        ? reason.message : "I couldn’t get a reply. Please retry or contact the team.");
      setActivity("error");
    }
  }

  function choose(action: ChatAction) {
    if (busy) return;
    setError("");
    if (action === "contact") return visit("contact");
    if (action === "quote") {
      setQualifying(true);
      setActivity("idle");
      return;
    }
    setHistory(previous => [...previous, { role: "user", content: actionNames[action] }]);
    respond(action === "team" ? team : catalogue);
  }

  function renderAction(action: ChatAction) {
    if (action === "whatsapp") return (
      <a key={action} href={SITE.whatsapp} target="_blank" rel="noreferrer">
        <MessageCircle aria-hidden size={15} />WhatsApp
      </a>
    );
    if (action === "email") return (
      <a key={action} href={`mailto:${ASSISTANT_EMAIL}`}><Mail aria-hidden size={15} />Email</a>
    );
    return <button key={action} type="button" onClick={() => choose(action)}>{actionNames[action]}</button>;
  }

  const suggestions = new Set(reply?.actions);
  if (reply?.leadStatus && reply.leadStatus !== "none") suggestions.add("quote");
  if (!suggestions.size && !reply?.suggestedReplies?.length) {
    suggestions.add("quote");
    suggestions.add("team");
  }
  const last = history.at(-1);
  const label = connectionLabel(mode, connected, checkFailed || !!error || activity === "error");
  return (
    <dialog
      className={styles.panel} ref={dialog} aria-labelledby="assistant-title"
      aria-describedby="assistant-status"
      onCancel={event => {
        event.preventDefault();
        if (confirmEnd) { setConfirmEnd(false); title.current?.focus(); }
        else onHide(false);
      }}
      onClick={event => { if (event.target === dialog.current) onHide(false); }}
    >
      <header className={styles.header}>
        <div className={styles.portrait}><RobotMascot state={activity} /></div>
        <div className={styles.identity}>
          <h2 id="assistant-title" ref={title} tabIndex={-1}>Veniaro AI</h2>
          <p id="assistant-status" data-online={connected && mode === "configured" && activity !== "error"} role="status">
            {activity === "working" ? "Sending brief…" : label}
          </p>
        </div>
        <button type="button" aria-label="Minimize chat" onClick={() => onHide(false)}><Minus size={20} /></button>
        <button type="button" aria-label="Close chat" disabled={activity === "working"} onClick={() => {
          if (history.length || draft || qualifying) setConfirmEnd(true);
          else onHide(true);
        }}><X size={19} /></button>
      </header>

      {confirmEnd && (
        <div role="alert" className={styles.confirm}>
          <p>End this chat and clear your messages and draft from this window?</p>
          <button type="button" ref={keepChat} onClick={() => { setConfirmEnd(false); title.current?.focus(); }}>Keep chatting</button>
          <button type="button" onClick={() => onHide(true)}>End and clear</button>
        </div>
      )}

      <div className={styles.content} inert={confirmEnd}>
        {qualifying && mode ? (
          <LeadQualification
            mode={mode}
            service={reply?.recommendedServices?.length === 1 ? reply.recommendedServices[0] : undefined}
            onActivity={setActivity}
            onCancel={() => { setQualifying(false); setActivity("idle"); title.current?.focus(); }}
            submit={(lead, requestId) => submitLead(sessionId, lead, requestId, lifetime.current!.signal)}
            onContact={() => visit("contact")}
          />
        ) : (
          <>
            <div className={styles.log} ref={log} tabIndex={0} aria-label="Conversation" role="region">
              <Conversation history={history} />
              {pending && <p role="status" className={styles.thinking}>Thinking…</p>}
              {checkFailed && (
                <div className={styles.options}>
                  <p role="alert">I couldn’t check the connection.</p>
                  <button type="button" onClick={() => { setCheckFailed(false); setActivity("idle"); setAttempt(n => n + 1); }}>
                    <RotateCcw size={14} aria-hidden />Retry
                  </button>
                  {renderAction("contact")}
                </div>
              )}
              {error && last && (
                <div className={styles.options}>
                  <p role="alert">{error}</p>
                  <button type="button" onClick={() => send(last.content, true)}><RotateCcw size={14} aria-hidden />Retry</button>
                  {renderAction("team")}
                </div>
              )}
              {!history.length && !checkFailed && (
                <div className={styles.choices}>
                  {choices.map(choice => (
                    <button
                      key={choice.label} type="button" disabled={!mode}
                      onClick={() => "action" in choice ? choose(choice.action) : send(choice.label)}
                    >
                      <choice.icon aria-hidden width={18} height={18} strokeWidth={1.8} />
                      {choice.label}
                    </button>
                  ))}
                </div>
              )}
              {reply && (
                <div className={styles.options}>
                  {SERVICES.filter(service => reply.recommendedServices?.includes(service.id)).map(service => (
                    <button type="button" key={service.id} onClick={() => visit(service.id)}>
                      {service.name} <ArrowUpRight size={15} aria-hidden />
                    </button>
                  ))}
                  {Array.from(new Set(reply.suggestedReplies)).map(text => (
                    <button key={text} type="button" dir="auto" onClick={() => send(text)}>{text}</button>
                  ))}
                  {Array.from(suggestions).map(renderAction)}
                </div>
              )}
            </div>
            <form className={styles.composer} onSubmit={event => { event.preventDefault(); void send(draft); }}>
              <div>
                <textarea
                  aria-label={offline ? "Search services" : "Message Veniaro AI"}
                  disabled={!mode || pending}
                  rows={1} maxLength={MESSAGE_LIMIT} dir="auto" enterKeyHint="send"
                  value={draft}
                  placeholder={offline ? "Search services…" : "Ask about your project…"}
                  onChange={event => { setDraft(event.target.value); setActivity(event.target.value ? "listening" : "idle"); }}
                  onBlur={() => { if (activity === "listening") setActivity("idle"); }}
                  onKeyDown={event => {
                    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                      event.preventDefault();
                      event.currentTarget.form?.requestSubmit();
                    }
                  }}
                />
                <button type="submit" aria-label={offline ? "Search" : "Send message"} disabled={pending || !draft.trim()}>
                  <Send size={18} aria-hidden />
                </button>
              </div>
              <p>{offline ? "Local service search · Messages stay in this tab" :
                mode === "mock" ? "Test mode · Use sample details only" :
                "AI assistant · Share contact details in the quote form"}</p>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
