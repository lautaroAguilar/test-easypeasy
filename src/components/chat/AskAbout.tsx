"use client";

import { MessageCircleQuestion } from "lucide-react";
import { useChatUI } from "@/components/chat/ChatContext";

export default function AskAbout({
  question,
  label,
}: {
  question: string;
  label: string;
}) {
  const { ask } = useChatUI();
  return (
    <button type="button" className="ask-about" onClick={() => ask(question)}>
      <MessageCircleQuestion aria-hidden size={16} />
      {label}
    </button>
  );
}
