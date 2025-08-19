import React, { useState } from "react";
import type { Message } from "../types/message";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "welcome to CURSED CHAT ☠️", sender: "them", sentAt: Date.now() - 60_000 },
    { id: "2", text: "send something unhinged", sender: "them", sentAt: Date.now() - 55_000 },
    { id: "3", text: "ok bro, testing", sender: "them", sentAt: Date.now() - 50_000 },
  ]);

  function handleSend(text: string) {
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, sender: "me", sentAt: Date.now() },
    ]);
  }

  return (
    <div role="region" aria-label="Chat window" className="window">
      <div className="titlebar">
        <span className="dots"><span className="dot"></span><span className="dot"></span><span className="dot"></span></span>
        CURSED CHAT // v0.1
      </div>

      <div className="statusBar">
        <marquee behavior="scroll" direction="left" scrollamount="6">
          connecting to 127.0.0.1:666 • theme: webcore/neobrutalism • do not tap the glass
        </marquee>
      </div>

      <MessageList messages={messages} />

      <ChatInput onSend={handleSend} />
    </div>
  );
}
