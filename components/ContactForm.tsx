"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ?? "Something went wrong. Please email me directly.",
        );
        return;
      }

      setStatus("sent");
      setFeedback("Message sent! I will get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Honeypot field hidden from real users */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <label
          htmlFor="contact-name"
          className="block text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          disabled={sending}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="Abhay Sharma"
          className="mt-2 w-full rounded-none border-b border-rule bg-transparent py-3 text-[16px] text-ink placeholder:text-muted/50 focus:border-silk focus:outline-none disabled:opacity-60"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          Email address
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          disabled={sending}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="you@example.com"
          className="mt-2 w-full rounded-none border-b border-rule bg-transparent py-3 text-[16px] text-ink placeholder:text-muted/50 focus:border-silk focus:outline-none disabled:opacity-60"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          Project or message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          disabled={sending}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="Tell me a little about what you're building..."
          className="mt-2 w-full resize-none rounded-none border-b border-rule bg-transparent py-3 text-[16px] text-ink placeholder:text-muted/50 focus:border-silk focus:outline-none disabled:opacity-60"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={sending}
          className="border border-ink bg-ink px-7 py-3 text-[14px] font-medium uppercase tracking-[0.14em] text-paper transition-colors duration-240 hover:border-silk hover:bg-silk hover:text-white! disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Sending..." : "Send message"}
        </button>

        {feedback && (
          <p
            role="status"
            className={`text-[13px] ${
              status === "error" ? "text-silk" : "text-ink"
            }`}
          >
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
