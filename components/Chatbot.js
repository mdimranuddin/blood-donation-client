"use client";

import { useEffect, useRef, useState } from "react";

const suggestions = [
  "Who can donate blood?",
  "How should I prepare before donating?",
  "What happens during donation?",
  "What should I do after donating?",
];

const greeting = {
  role: "bot",
  text: "Hi! I'm HEMORA Assistant. How can I help you learn about blood donation today?",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([greeting]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  async function send(text) {
    const question = text.trim();
    if (!question || loading) return;

    const next = [...messages, { role: "user", text: question }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chatbot`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      setMessages([...next, { role: "bot", text: data.reply || "Sorry, I could not answer right now." }]);
    } catch (error) {
      setMessages([...next, { role: "bot", text: "Sorry, I could not connect. Please try again later." }]);
    }
    setLoading(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    send(input);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="glass bg-base-200/95 rounded-box shadow-2xl w-[calc(100vw-2rem)] sm:w-96 h-[32rem] max-h-[75vh] flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-base-300">
            <div>
              <p className="font-bold">
                <span className="text-primary">Hemo</span>ra Assistant
              </p>
              <p className="text-xs opacity-60">Ask about blood donation</p>
            </div>
            <button onClick={() => setOpen(false)} className="btn btn-ghost btn-sm btn-square" aria-label="Close chat">
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map((m, i) => (
              <div key={i} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
                <div className={`chat-bubble whitespace-pre-line text-sm ${m.role === "user" ? "chat-bubble-primary" : ""}`}>
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat chat-start">
                <div className="chat-bubble">
                  <span className="loading loading-dots loading-sm" />
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 mt-1">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => send(s)} className="btn btn-outline btn-primary btn-xs h-auto py-1 text-left">
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <p className="px-4 pb-2 text-[11px] opacity-60">
            General information only. For personal medical advice, please consult a healthcare professional.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-2 p-3 border-t border-base-300">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              maxLength={500}
              className="input input-bordered input-sm flex-1"
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={loading || !input.trim()}>
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="btn btn-primary btn-circle btn-lg glow-red"
        aria-label="Open chat assistant"
      >
        {open ? (
          <span className="text-xl">✕</span>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4-.8L3 20l1.3-3.9C3.5 14.9 3 13.5 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>
    </div>
  );
}
