"use client";
import { useState } from "react";
import { CONTACT } from "@/lib/site";

type F = { name: string; email: string; subject: string; message: string };
const empty: F = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [v, setV] = useState<F>(empty);
  const [err, setErr] = useState<Partial<F>>({});
  const [done, setDone] = useState(false);

  function validate() {
    const e: Partial<F> = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
    if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
    if (v.message.trim().length < 10) e.message = "Please write at least 10 characters.";
    return e;
  }
  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(); setErr(e);
    if (Object.keys(e).length) { setDone(false); return; }
    // No server-side mail service yet: open the visitor's email app with the message filled in.
    const body = `${v.message}\n\nName: ${v.name}\nEmail: ${v.email}`;
    window.location.href = `mailto:${CONTACT.emails.join(",")}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  }
  const field = (k: keyof F, label: string, type = "text", area = false) => {
    const common = { id: k, name: k, value: v[k], "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${k}-e` : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); setDone(false); },
      className: "mt-2 w-full border border-gold/30 bg-obsidian px-4 py-3 text-ivory focus:border-gold" };
    return (
      <div>
        <label htmlFor={k} className="text-sm text-mist">{label}</label>
        {area ? <textarea rows={6} {...common} /> : <input type={type} autoComplete={k === "name" ? "name" : k === "email" ? "email" : "off"} {...common} />}
        {err[k] && <p id={`${k}-e`} role="alert" className="mt-1 text-sm text-[#e8a0a0]">{err[k]}</p>}
      </div>
    );
  };
  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {field("name", "Name")}{field("email", "Email", "email")}{field("subject", "Subject")}{field("message", "Message", "text", true)}
      <button type="submit" className="btn btn-solid">Send by email</button>
      {done && (
        <p role="status" className="border border-gold/40 bg-coal p-4 text-mist">
          Your email app should open with this message filled in. Press send there to deliver it. If nothing opens, email <a className="text-ivory underline" href={`mailto:${CONTACT.emails[0]}`}>{CONTACT.emails[0]}</a> or message us on WhatsApp.
        </p>
      )}
    </form>
  );
}
