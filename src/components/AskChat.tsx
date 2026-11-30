"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageCircle, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Suggestion } from "@/components/ai-elements/suggestion";
import { useChatUI } from "@/components/chat/ChatContext";
import type { Locale } from "@/lib/i18n";

const MAX_CHARS = 600;

export type ChatLabels = {
  launcherOpen: string;
  launcherClose: string;
  panelLabel: string;
  title: string;
  subtitle: string;
  close: string;
  suggestionsIntro: string;
  suggestions: string[];
  placeholder: string;
  inputLabel: string;
  footer: string;
  thinking: string;
  retry: string;
  send: string;
  stop: string;
  genericError: string;
};

/** El servidor manda el motivo del error; si viene como JSON (errores antes de empezar a responder), lo leemos. */
function errorText(error: Error, fallback: string): string {
  try {
    const parsed = JSON.parse(error.message);
    if (parsed && typeof parsed.error === "string") return parsed.error;
  } catch {
    // No era JSON: es el mensaje del stream tal cual.
  }
  return error.message || fallback;
}

/** Chat flotante: queda montado siempre para no perder la conversación al cerrarlo. */
export default function AskChat({
  locale,
  t,
}: {
  locale: Locale;
  t: ChatLabels;
}) {
  const { open, setOpen, pending, clearPending } = useChatUI();
  const [input, setInput] = useState("");
  // El idioma viaja con cada pedido: la API lo usa para los errores y como idioma por defecto de las respuestas.
  const [transport] = useState(
    () =>
      new DefaultChatTransport({ api: "/api/chat", body: { lang: locale } }),
  );
  const { messages, sendMessage, regenerate, status, stop, error } = useChat({
    transport,
  });
  const busy = status === "submitted" || status === "streaming";
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  function ask(text: string) {
    const clean = text.trim();
    if (!clean || busy) return;
    sendMessage({ text: clean });
    setInput("");
  }

  // Preguntas que llegan desde los botones "Preguntar sobre esto" del artículo.
  useEffect(() => {
    if (pending && !busy) {
      sendMessage({ text: pending });
      clearPending();
    }
  }, [pending, busy, sendMessage, clearPending]);

  // Foco al abrir, Escape para cerrar.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector("textarea")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  function onSubmit(message: PromptInputMessage) {
    ask(message.text ?? "");
  }

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        aria-expanded={open}
        aria-controls="chat-panel"
        onClick={() => setOpen(!open)}
        data-open={open}
      >
        {open ? (
          <X aria-hidden size={20} />
        ) : (
          <MessageCircle aria-hidden size={20} />
        )}
        <span>{open ? t.launcherClose : t.launcherOpen}</span>
      </button>

      <div
        id="chat-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="false"
        aria-label={t.panelLabel}
        className="chat-panel bg-background text-foreground"
        data-open={open}
        hidden={!open}
      >
        <header className="chat-head">
          <div>
            <p className="chat-title">{t.title}</p>
            <p className="chat-sub">{t.subtitle}</p>
          </div>
          <button
            type="button"
            className="chat-close"
            onClick={() => setOpen(false)}
            aria-label={t.close}
          >
            <X aria-hidden size={18} />
          </button>
        </header>

        <Conversation className="chat-conversation">
          <ConversationContent className="gap-6 p-4">
            {messages.length === 0 && (
              <div className="flex flex-col gap-3 py-2">
                <p className="text-muted-foreground text-sm">
                  {t.suggestionsIntro}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.suggestions.map((q) => (
                    <Suggestion
                      key={q}
                      suggestion={q}
                      onClick={ask}
                      className="h-auto whitespace-normal py-1.5 text-left"
                    />
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <Message from={message.role} key={message.id}>
                <MessageContent>
                  {message.parts.map((part, i) =>
                    part.type === "text" ? (
                      message.role === "assistant" ? (
                        <MessageResponse key={`${message.id}-${i}`}>
                          {part.text}
                        </MessageResponse>
                      ) : (
                        <p
                          key={`${message.id}-${i}`}
                          className="whitespace-pre-wrap"
                        >
                          {part.text}
                        </p>
                      )
                    ) : null,
                  )}
                </MessageContent>
              </Message>
            ))}

            {status === "submitted" && (
              <Message from="assistant">
                <MessageContent>
                  <Shimmer>{t.thinking}</Shimmer>
                </MessageContent>
              </Message>
            )}

            {error && (
              <div role="alert" className="chat-error">
                <p>{errorText(error, t.genericError)}</p>
                <button
                  type="button"
                  className="chat-retry"
                  onClick={() => regenerate()}
                  disabled={busy}
                >
                  <RotateCcw aria-hidden size={14} />
                  {t.retry}
                </button>
              </div>
            )}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <div className="border-t border-border p-3">
          <PromptInput onSubmit={onSubmit}>
            <PromptInputBody>
              <PromptInputTextarea
                value={input}
                onChange={(e) => setInput(e.currentTarget.value)}
                placeholder={t.placeholder}
                maxLength={MAX_CHARS}
                aria-label={t.inputLabel}
              />
            </PromptInputBody>
            <PromptInputFooter>
              <PromptInputTools>
                <span className="px-2 text-muted-foreground text-xs">
                  {t.footer}
                </span>
              </PromptInputTools>
              <PromptInputSubmit
                status={status}
                onStop={stop}
                disabled={!busy && !input.trim()}
                aria-label={busy ? t.stop : t.send}
              />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </div>
    </>
  );
}
