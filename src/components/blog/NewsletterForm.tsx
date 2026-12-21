"use client";

import { useState } from "react";

// Sends the signup to the site inbox through /contact.php (cPanel), so the team can add it to their list.
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: "Newsletter signup",
          name: "Newsletter subscriber",
          email,
          website,
          message: `Please add ${email} to the Agrodakk updates list.`,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="rounded-full px-6 py-4 font-semibold text-center" style={{ background: "rgba(63,174,98,0.16)", color: "#9fd4b0" }}>
        Thanks! You're on the list.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex flex-col sm:flex-row gap-3 p-1.5 rounded-[28px] sm:rounded-full" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)" }}>
        <label className="flex-1">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="w-full bg-transparent px-5 py-3.5 text-white placeholder:text-[#9fb0d4] outline-none"
          />
        </label>
        <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full px-7 py-3.5 font-semibold text-sm text-white transition-colors hover:bg-[#0a5524] disabled:opacity-60"
          style={{ background: "var(--green)" }}
        >
          {status === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-3 text-sm" style={{ color: "#fca5a5" }}>
          Something went wrong. Please try again, or email us directly.
        </p>
      )}
    </form>
  );
}
