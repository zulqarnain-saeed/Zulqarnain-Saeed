import { type FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { profile } from "@/data/portfolio";

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to a temporary selection for browsers without clipboard access.
  }
  const temporary = document.createElement("textarea");
  temporary.value = text;
  temporary.style.position = "fixed";
  temporary.style.left = "-9999px";
  document.body.appendChild(temporary);
  temporary.select();
  const success = document.execCommand("copy");
  document.body.removeChild(temporary);
  return success;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const messageText = () =>
    ["Name: " + name.trim(), "Reply email: " + email.trim(), "", message.trim()].join("\n");

  function openMail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Portfolio inquiry from " + name.trim());
    const body = encodeURIComponent(messageText());
    window.location.href = "mailto:" + profile.email + "?subject=" + subject + "&body=" + body;
    toast.info("Your email app should open. If it doesn't, use Copy message.");
  }

  async function copyEmail() {
    const success = await copyToClipboard(profile.email);
    if (success) {
      setCopiedEmail(true);
      toast.success("Email address copied");
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      toast.error("Copy unavailable. Please select the email address above.");
    }
  }

  async function copyMessage() {
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Enter your name, email and message first.");
      return;
    }
    const success = await copyToClipboard("To: " + profile.email + "\n\n" + messageText());
    if (success) toast.success("Message copied. Paste it into your preferred email app.");
    else toast.error("Copy unavailable. Use Open email app instead.");
  }

  return (
    <section id="contact" className="section-shell scroll-mt-24">
      <div className="relative overflow-hidden rounded-[1.8rem] border border-lime/25 bg-surface p-6 sm:p-10 lg:p-12">
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-[340px] rounded-full bg-lime/10 blur-3xl" />
        <p className="eyebrow">08 / Contact</p>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Have an opportunity<br /><span className="text-lime">or an idea? Let's talk.</span>
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          I'm interested in software engineering internships, collaborative projects and opportunities to keep learning through real development work.
        </p>

        <div className="relative mt-10 grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            <a href={"mailto:" + profile.email} className="group flex items-start gap-4 rounded-2xl border border-line bg-bg p-5 hover:border-lime/60">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime/10 text-lime"><Mail className="size-5" /></span>
              <span className="min-w-0">
                <span className="block text-xs font-bold tracking-widest text-dim uppercase">Email</span>
                <span className="mt-1 block break-all text-sm font-semibold text-fg group-hover:text-lime">{profile.email}</span>
              </span>
            </a>
            <button type="button" onClick={copyEmail} aria-label="Copy email address" className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line px-4 text-sm font-semibold hover:border-lime hover:text-lime">
              {copiedEmail ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copiedEmail ? "Copied" : "Copy email address"}
            </button>
            <a href={profile.phoneHref} className="group flex items-center gap-4 rounded-2xl border border-line bg-bg p-5 hover:border-lime/60">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime/10 text-lime"><Phone className="size-5" /></span>
              <span><span className="block text-xs font-bold tracking-widest text-dim uppercase">Phone</span><span className="mt-1 block text-sm font-semibold group-hover:text-lime">{profile.phone}</span></span>
            </a>
            <p className="flex items-center gap-2 px-1 text-sm text-muted"><MapPin className="size-4 text-lime" /> {profile.location}</p>
            <div className="flex flex-wrap gap-3">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="outline-btn"><Linkedin className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5" /></a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="outline-btn"><Github className="size-4" /> GitHub <ArrowUpRight className="size-3.5" /></a>
            </div>
          </div>

          <form onSubmit={openMail} className="rounded-2xl border border-line bg-bg p-5 sm:p-7">
            <h3 className="font-display text-xl font-semibold">Write a message</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">This form opens your email application; it does not send data to a server.</p>
            <div className="mt-6 space-y-4">
              <label className="block text-sm font-medium" htmlFor="contact-name">Your name</label>
              <input id="contact-name" type="text" name="name" autoComplete="name" required maxLength={100}
                value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name"
                className="-mt-2 block min-h-12 w-full rounded-xl border border-line bg-elev px-4 py-3 text-fg outline-none placeholder:text-dim focus:border-lime" />

              <label className="block text-sm font-medium" htmlFor="contact-email">Your email</label>
              <input id="contact-email" type="email" name="email" autoComplete="email" required maxLength={254}
                value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com"
                className="-mt-2 block min-h-12 w-full rounded-xl border border-line bg-elev px-4 py-3 text-fg outline-none placeholder:text-dim focus:border-lime" />

              <label className="block text-sm font-medium" htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" required maxLength={2500} rows={5}
                value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell me about your opportunity or project..."
                className="-mt-2 block w-full resize-y rounded-xl border border-line bg-elev px-4 py-3 text-fg outline-none placeholder:text-dim focus:border-lime" />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="submit" className="primary-btn"><Send className="size-4" /> Open email app</button>
              <button type="button" onClick={copyMessage} className="outline-btn"><Copy className="size-4" /> Copy message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
