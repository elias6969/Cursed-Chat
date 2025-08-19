import React, { useRef } from "react";
import type { Message } from "../types/message";
import { MessageBubble } from "./MessageBubble";
import { useAutoscroll } from "../hooks/useAutoscroll";

interface Props {
  messages: Message[];
}

export function MessageList({ messages }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useAutoscroll(scrollRef, [messages.length]);

  return (
    <div ref={scrollRef} role="list" aria-label="Messages" className="messages">
      {messages.map((m) => (
        <MessageBubble key={m.id} msg={m} />
      ))}
    </div>
  );
}
