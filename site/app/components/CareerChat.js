"use client";

import { useEffect, useRef, useState } from "react";

const starters = [
  "What impact have you made at 5CA?",
  "Tell me about your Microsoft Fabric experience.",
  "How do you use agentic AI and vibe coding?",
];

const greeting = {
  role: "assistant",
  content: "Hi, I’m Adam’s digital twin. Ask me about my data engineering journey, Microsoft Fabric work, certifications, or how I build with AI.",
};

export default function CareerChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([greeting]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const endOfMessages = useRef(null);

  useEffect(() => {
    endOfMessages.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, pending, open]);

  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("open-career-chat", openChat);
    return () => window.removeEventListener("open-career-chat", openChat);
  }, []);

  async function sendMessage(value = input) {
    const content = value.trim();
    if (!content || pending) return;

    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.map(({ role, content: text }) => ({ role, content: text })) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "I couldn’t send that question. Please try again.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (sendError) {
      setError(sendError.message || "The chat is having trouble right now. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="career-chat">
      {open && <section className="chat-window" aria-label="Chat with Adam’s digital twin">
        <header className="chat-header">
          <div className="chat-avatar">A<span>.</span></div>
          <div className="chat-heading"><strong>Adam’s digital twin</strong><span><i/> CAREER Q&amp;A · FREE MODEL ROUTER</span></div>
          <button className="chat-close" type="button" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
        </header>
        <div className="chat-messages" aria-live="polite" aria-relevant="additions text">
          {messages.map((message, index) => <article className={`chat-message ${message.role}`} key={`${index}-${message.role}`}>
            <span className="chat-speaker">{message.role === "user" ? "YOU" : "ADAM"}</span>
            <p>{message.content}</p>
          </article>)}
          {messages.length === 1 && <div className="chat-starters"><span>TRY ASKING</span>{starters.map((starter) => <button type="button" key={starter} onClick={() => sendMessage(starter)}>{starter}<b>↗</b></button>)}</div>}
          {pending && <div className="chat-thinking"><span/><span/><span/> Adam is thinking</div>}
          <div ref={endOfMessages}/>
        </div>
        {error && <p className="chat-error" role="alert">{error}</p>}
        <form className="chat-form" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
          <input value={input} onChange={(event) => setInput(event.target.value)} maxLength={1000} placeholder="Ask about Adam’s career…" aria-label="Your question" disabled={pending}/>
          <button type="submit" disabled={!input.trim() || pending} aria-label="Send question">↑</button>
        </form>
        <div className="chat-privacy">Messages are sent to OpenRouter to generate a reply.</div>
      </section>}
      <button className={`chat-launcher${open ? " is-open" : ""}`} type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close digital twin chat" : "Chat with Adam’s digital twin"}>
        <span className="chat-launcher-icon">{open ? "×" : "✳"}</span><span>{open ? "CLOSE CHAT" : "ASK ADAM’S DIGITAL TWIN"}</span><span className="chat-launcher-arrow">{open ? "" : "↗"}</span>
      </button>
    </div>
  );
}
