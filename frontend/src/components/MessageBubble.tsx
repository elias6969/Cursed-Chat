import React from "react";
import type { Message } from "../types/message";
import { formatTime } from "../utils/formatTime";

interface Props {
  msg: Message;
}

export function MessageBubble({ msg }: Props) {
  const isMe = msg.sender === "me";
  return (
    <div
      role="listitem"
      aria-label={isMe ? "Your message" : "Incoming message"}
      className={`bubble ${isMe ? "bubble--me" : "bubble--them"}`}
    >
      <div>{msg.text}</div>
      <div className="time">{formatTime(msg.sentAt)}</div>
    </div>
  );
}
