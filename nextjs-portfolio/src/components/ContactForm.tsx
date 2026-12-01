"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Failed to send message.",
        });
      } else {
        setFeedback({
          type: "success",
          text: data.message || "Message sent successfully!",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {feedback && (
        <div className="mb-8 alert-animate">
          <div
            className={`glass-panel p-5 text-center flex justify-between items-center ${
              feedback.type === "success"
                ? "border-[#00b894]/50 bg-[#00b894]/5"
                : "border-red-500/50 bg-red-500/10"
            }`}
          >
            <div className="flex items-center gap-3">
              <i
                className={`fa ${
                  feedback.type === "success"
                    ? "fa-check-circle text-[#00b894]"
                    : "fa-exclamation-triangle text-red-400"
                } text-xl`}
              />
              <strong className="text-white font-semibold">{feedback.text}</strong>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-white opacity-50 hover:opacity-100 transition bg-transparent border-0 cursor-pointer"
            >
              <i className="fa fa-times" />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1 block">
              Full Name
            </label>
            <input
              type="text"
              className="dark-input"
              name="name"
              placeholder="Aditya Saini"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1 block">
              Email Address
            </label>
            <input
              type="email"
              className="dark-input"
              name="email"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-400 ml-1 block">
            Subject
          </label>
          <input
            type="text"
            className="dark-input"
            name="subject"
            placeholder="Project Inquiry / Collaboration"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-400 ml-1 block">
            Message
          </label>
          <textarea
            className="dark-input"
            name="message"
            rows={5}
            placeholder="Tell me more about your requirements..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-gray-500 italic max-w-xs text-center md:text-left">
            Messages are saved securely and delivered directly to Aditya&apos;s inbox.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="w-full md:w-auto bg-[#00b894] hover:bg-white text-black font-bold py-4 px-10 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(0,184,148,0.3)] hover:scale-105 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send Message"}{" "}
            <i className="fa fa-paper-plane" />
          </button>
        </div>
      </form>
    </>
  );
}
