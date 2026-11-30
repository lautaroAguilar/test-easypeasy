"use client";

import { Check, MessageCircle, Share } from "lucide-react";
import { useState } from "react";
import { useChatUI } from "@/components/chat/ChatContext";

type Labels = { label: string; ask: string; share: string; copied: string };

export default function ArticleActions({ t }: { t: Labels }) {
  const { ask } = useChatUI();
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // La persona canceló el diálogo de compartir: no hay nada que hacer.
    }
  }

  return (
    <div className="actions" role="group" aria-label={t.label}>
      <button type="button" className="action" onClick={() => ask()}>
        <MessageCircle aria-hidden size={20} />
        <span>{t.ask}</span>
      </button>
      <button type="button" className="action" onClick={share}>
        {copied ? (
          <Check aria-hidden size={20} />
        ) : (
          <Share aria-hidden size={20} />
        )}
        <span>{copied ? t.copied : t.share}</span>
      </button>
    </div>
  );
}
