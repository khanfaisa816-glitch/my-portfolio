import { useMemo, useState } from "react";
import { Reveal } from "./Reveal";
import { site } from "../data/siteData";

function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", msg: "" });
  const [copied, setCopied] = useState(false);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "your website"}`);
    const body = encodeURIComponent(`Hi Shah Faisal,\n\n${form.message || ""}\n\n— ${form.name || ""}${form.email ? ` (${form.email})` : ""}`);
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  }, [form]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((p) => { if (!p[name]) return p; const n = { ...p }; delete n[name]; return n; });
  };

  const validate = () => {
    const n = {};
    if (!form.name.trim()) n.name = "Please enter your name.";
    if (!form.email.trim()) n.email = "Please enter your email address.";
    else if (!isEmail(form.email)) n.email = "Please enter a valid email address.";
    if (!form.message.trim()) n.message = "Please write a message.";
    else if (form.message.trim().length < 15) n.message = "Please add a bit more detail (at least 15 characters).";
    return n;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "idle", msg: "" });
    const n = validate();
    if (Object.keys(n).length) { setErrors(n); return; }

    if (site.formspreeId) {
      try {
        setStatus({ type: "loading", msg: "Sending..." });
        const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: form.name, email: form.email, message: form.message, _subject: `Portfolio inquiry from ${form.name}` }),
        });
        if (res.ok) {
          setStatus({ type: "success", msg: "Message sent. Thank you — I’ll get back to you soon." });
          setForm({ name: "", email: "", message: "" });
        } else {
          setStatus({ type: "error", msg: "Something went wrong. Please email me directly." });
        }
      } catch {
        setStatus({ type: "error", msg: "Could not send right now. Please email me directly." });
      }
      return;
    }
    window.location.href = mailto;
    setStatus({ type: "info", msg: "Your email client should open with a prefilled message. If it doesn't, email me directly." });
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(site.email); } catch {
      const ta = document.createElement("textarea"); ta.value = site.email; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
    }
    setCopied(true); setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section id="contact" className="border-b border-[#D8D2C9]">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="section-index">08 / Contact</p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] leading-relaxed max-w-[220px]">
                A good idea deserves a good conversation.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <h2 className="font-sans text-[clamp(2.6rem,7vw,6.6rem)] leading-[0.9] tracking-[-0.05em] font-medium max-w-[980px]">
                Let’s build
                <br />
                <span className="serif italic font-normal text-[#D94A2B]">something useful.</span>
              </h2>
              <p className="mt-8 text-[17px] md:text-[19px] leading-[1.8] text-[#4A4641] max-w-[620px]">
                I’m open to interesting projects, collaborations, and learning opportunities. If you have something in mind, I’d love to hear about it.
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-12 border-t border-[#D8D2C9] pt-10">
              <Reveal className="md:col-span-5" delay={0.05}>
                <div className="space-y-0">
                  <div className="py-5 border-b border-[#D8D2C9]">
                    <p className="meta-label">Email</p>
                    <div className="mt-2 flex items-center justify-between gap-4">
                      <a href={`mailto:${site.email}`} className="text-[16px] text-[#141414] hover:text-[#D94A2B] transition-colors break-all">{site.email}</a>
                      <button type="button" onClick={copyEmail} className="shrink-0 font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63] hover:text-[#141414] px-2 py-2 min-h-[44px] transition-colors" aria-label="Copy email">
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>
                  <div className="py-5 border-b border-[#D8D2C9]">
                    <p className="meta-label">LinkedIn</p>
                    <a href={site.socials.linkedin} target="_blank" rel="noreferrer noopener" data-cursor="magnetic" data-cursor-color="#0A66C2" className="mt-2 inline-flex items-center gap-2 text-[16px] text-[#141414] hover:text-[#D94A2B] transition-colors link-arrow">
                      <span>Connect on LinkedIn</span><span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <div className="py-5 border-b border-[#D8D2C9]">
                    <p className="meta-label">GitHub</p>
                    <a href={site.socials.github} target="_blank" rel="noreferrer noopener" data-cursor="magnetic" data-cursor-color="#24292F" className="mt-2 inline-flex items-center gap-2 text-[16px] text-[#141414] hover:text-[#D94A2B] transition-colors link-arrow">
                      <span>github.com/khanfaisa816-glitch</span><span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <div className="py-5 border-b border-[#D8D2C9]">
                    <p className="meta-label">Location</p>
                    <p className="mt-2 text-[16px] text-[#141414]">{site.location}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="md:col-span-7" delay={0.1}>
                <form onSubmit={onSubmit} noValidate className="md:pl-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                    <div>
                      <label htmlFor="name" className="field-label">Name</label>
                      <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange}
                        className={`field-input ${errors.name ? "error" : ""}`} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                      {errors.name && <p id="name-err" className="field-error" role="alert">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">Email</label>
                      <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange}
                        className={`field-input ${errors.email ? "error" : ""}`} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                      {errors.email && <p id="email-err" className="field-error" role="alert">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="mt-8">
                    <label htmlFor="message" className="field-label">Message</label>
                    <textarea id="message" name="message" rows={5} value={form.message} onChange={onChange}
                      className={`field-input resize-y min-h-[140px] ${errors.message ? "error" : ""}`} placeholder="Tell me about your project, idea, or opportunity..." aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
                    {errors.message && <p id="message-err" className="field-error" role="alert">{errors.message}</p>}
                  </div>

                  <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
                    <button type="submit" disabled={status.type === "loading"} className="btn-ink disabled:opacity-60 disabled:cursor-not-allowed">
                      <span>{status.type === "loading" ? "Sending..." : "Send Message"}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                    </button>
                    <p className="text-[12px] leading-[1.7] text-[#6F6A63] max-w-[320px]">
                      {site.formspreeId ? "This form sends directly." : "Opens your email client with a prefilled message (no backend configured)."}
                    </p>
                  </div>

                  {status.msg && (
                    <p className={`mt-6 text-[14px] leading-[1.7] ${status.type === "error" ? "text-[#B83A2A]" : status.type === "success" ? "text-[#3F7A57]" : "text-[#4A4641]"}`} role="status" aria-live="polite">
                      {status.msg}
                    </p>
                  )}
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

