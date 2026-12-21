"use client";

import { useEffect, useState } from "react";

const TOPICS = [
  { id: "Bulk order", label: "Bulk order", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { id: "Partnership", label: "Partnership", icon: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" },
  { id: "Farmer registration", label: "I'm a farmer", icon: "M12 3v1m0 16v1m-8-9H3m18 0h-1M5.636 5.636l-.707-.707M19.071 19.071l-.707-.707M5.636 18.364l-.707.707M19.071 4.929l-.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" },
  { id: "General inquiry", label: "General", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
];

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-xl bg-[#f6f8fc] px-4 py-3.5 text-[15px] text-[#071d57] placeholder:text-[#8b93a8] outline-none border border-[#e3e8f0] transition focus:bg-white focus:border-[#0e6d2f] focus:ring-4 focus:ring-[#0e6d2f]/10";

export default function ContactForm({ email, whatsapp }: { email: string; whatsapp: string | null }) {
  const [topic, setTopic] = useState(TOPICS[0].id);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", message: "", website: "" });

  // Prefill from links like /contact/?topic=Bulk%20order&product=Dried%20Kunde
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("topic");
    const product = params.get("product");
    if (t && TOPICS.some((x) => x.id === t)) setTopic(t);
    if (product) {
      setForm((f) => (f.message ? f : { ...f, message: `I'm interested in ${product.slice(0, 80)}. ` }));
    }
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const summary = `${topic}\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\n\n${form.message}`;
  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(`${topic}: ${form.name}`)}&body=${encodeURIComponent(summary)}`;
  const whatsappHref = whatsapp ? `${whatsapp}?text=${encodeURIComponent(`Hello Agrodakk, ${topic.toLowerCase()}:\n\n${form.message}\n\n${form.name}`)}` : null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, topic }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || "We couldn't send your message right now.");
      setStatus("sent");
    } catch (err: any) {
      setError(err?.message && !err.message.includes("JSON") ? err.message : "We couldn't send your message right now.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="text-center py-16 px-6">
        <span className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "var(--green-50)", color: "var(--green)" }}>
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h3 className="font-display text-3xl mb-3" style={{ color: "var(--navy)" }}>
          Thank you, {form.name.split(" ")[0] || "friend"}!
        </h3>
        <p className="max-w-sm mx-auto leading-relaxed" style={{ color: "var(--body)" }}>
          Your message is on its way to our team. We usually reply within 24 hours on working days.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ name: "", email: "", phone: "", company: "", message: "", website: "" });
            setStatus("idle");
          }}
          className="mt-8 text-sm font-semibold underline underline-offset-4"
          style={{ color: "var(--green)" }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false}>
      {/* Topic picker */}
      <fieldset className="mb-8">
        <legend className="text-sm font-semibold mb-3" style={{ color: "var(--navy-900)" }}>
          What can we help you with?
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {TOPICS.map((t) => {
            const active = topic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopic(t.id)}
                aria-pressed={active}
                className="flex flex-col items-start gap-3 rounded-2xl p-4 text-left text-sm font-semibold transition-all"
                style={{
                  background: active ? "var(--navy)" : "#ffffff",
                  color: active ? "#ffffff" : "var(--navy-900)",
                  border: `1.5px solid ${active ? "var(--navy)" : "var(--line)"}`,
                  boxShadow: active ? "0 12px 24px -14px rgba(5,40,124,0.6)" : "none",
                }}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} style={{ color: active ? "#9fd4b0" : "var(--green)" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={t.icon} />
                </svg>
                {t.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-sm font-medium mb-2" style={{ color: "var(--navy-900)" }}>Full name *</span>
          <input required value={form.name} onChange={set("name")} className={inputClass} placeholder="Jane Wanjiru" autoComplete="name" maxLength={100} />
        </label>
        <label className="block">
          <span className="block text-sm font-medium mb-2" style={{ color: "var(--navy-900)" }}>Email *</span>
          <input required type="email" value={form.email} onChange={set("email")} className={inputClass} placeholder="you@company.com" autoComplete="email" />
        </label>
        <label className="block">
          <span className="block text-sm font-medium mb-2" style={{ color: "var(--navy-900)" }}>Phone</span>
          <input type="tel" value={form.phone} onChange={set("phone")} className={inputClass} placeholder="+254 7XX XXX XXX" autoComplete="tel" />
        </label>
        <label className="block">
          <span className="block text-sm font-medium mb-2" style={{ color: "var(--navy-900)" }}>Company / organisation</span>
          <input value={form.company} onChange={set("company")} className={inputClass} placeholder="Optional" autoComplete="organization" />
        </label>
        <label className="block sm:col-span-2">
          <span className="block text-sm font-medium mb-2" style={{ color: "var(--navy-900)" }}>Message *</span>
          <textarea
            required
            minLength={10}
            rows={5}
            value={form.message}
            onChange={set("message")}
            className={inputClass + " resize-y min-h-[140px]"}
            placeholder={
              topic === "Bulk order"
                ? "Which products, roughly how much, and where should we deliver?"
                : topic === "Farmer registration"
                ? "Where is your farm and what do you grow?"
                : "Tell us a little about what you need…"
            }
          />
        </label>
        {/* Honeypot: hidden from people, catches bots */}
        <input type="text" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      </div>

      {status === "error" && (
        <div className="mt-6 rounded-2xl p-5 text-sm" style={{ background: "#fff7f7", border: "1px solid #fecaca", color: "#7f1d1d" }}>
          <p className="font-semibold mb-1">{error}</p>
          <p className="mb-4" style={{ color: "#991b1b" }}>Your message is still here. You can send it another way:</p>
          <div className="flex flex-wrap gap-2">
            <a href={mailtoHref} className="rounded-full px-4 py-2 font-semibold text-white" style={{ background: "var(--navy)" }}>
              Send by email
            </a>
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-2 font-semibold text-white" style={{ background: "var(--green)" }}>
                Send on WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-xs leading-relaxed max-w-xs" style={{ color: "var(--muted)" }}>
          We only use your details to reply to this message.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm px-8 py-4 text-white transition-all hover:bg-[#0a5524] disabled:opacity-60"
          style={{ background: "var(--green)" }}
        >
          {status === "sending" ? "Sending…" : "Send message"}
          {status !== "sending" && (
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}
