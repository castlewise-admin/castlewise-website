"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Clock,
  ExternalLink,
  Globe,
  Layers,
  LifeBuoy,
  MapPin,
  Phone,
  Send,
  UserPlus,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
const tone = (pct: number, base = "white") => `color-mix(in srgb, var(--cw-cyan) ${pct}%, ${base})`;
const FOCUS = "focus:outline-none focus:border-[var(--cw-cyan)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--cw-cyan)_22%,transparent)]";
const FIELD = `w-full rounded-xl bg-white px-4 py-3 text-[0.95rem] font-normal transition-shadow ${FOCUS}`;

const topics = [
  { value: "society-enquiry", label: "Society redevelopment", icon: Building2, hint: "Tell us about your society location, flat count, or redevelopment stage..." },
  { value: "developer-enquiry", label: "Developer verification", icon: BadgeCheck, hint: "Share your company, RERA registration and the regions you build in..." },
  { value: "consultant", label: "PMC / Consultant onboarding", icon: UserPlus, hint: "Tell us about your practice, the societies you advise and where you work..." },
  { value: "support", label: "Portal support", icon: LifeBuoy, hint: "Describe the issue, the page you were on and your society name..." },
];

const channels = [
  { icon: Phone, label: "Phone", value: "+91 99231 25299", href: "tel:+919923125299", external: false },
  { icon: Globe, label: "Website", value: "www.castlewise.in", href: "https://www.castlewise.in", external: true },
  { icon: Layers, label: "Portal", value: "platform.castlewise.in", href: "https://platform.castlewise.in", external: true },
];

type IconProps = { size?: number; strokeWidth?: number; className?: string; "aria-hidden"?: boolean | "true" | "false" };

const SvgBase = ({ size = 24, strokeWidth = 2, className, children, ...rest }: IconProps & { children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
    strokeLinecap="round" strokeLinejoin="round" className={className} {...rest}>
    {children}
  </svg>
);

const FacebookIcon = (p: IconProps) => (
  <SvgBase {...p}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></SvgBase>
);

const YoutubeIcon = (p: IconProps) => (
  <SvgBase {...p}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </SvgBase>
);

const InstagramIcon = (p: IconProps) => (
  <SvgBase {...p}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </SvgBase>
);

const LinkedinIcon = (p: IconProps) => (
  <SvgBase {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </SvgBase>
);

const socials = [
  { icon: FacebookIcon, label: "Facebook", handle: "CastlewiseConsultancy", href: "https://www.facebook.com/CastlewiseConsultancy/", color: "#1877F2" },
  { icon: YoutubeIcon, label: "YouTube", handle: "@Castlewiseplatform", href: "https://www.youtube.com/@Castlewiseplatform", color: "#FF0000" },
  { icon: InstagramIcon, label: "Instagram", handle: "castlewiseconsultancy", href: "https://www.instagram.com/castlewiseconsultancy", color: "#E4405F" },
  { icon: LinkedinIcon, label: "LinkedIn", handle: "castlewise-consultancy", href: "https://www.linkedin.com/company/castlewise-consultancy/", color: "#0A66C2" },
];

const next = [
  { title: "You send an enquiry", note: "Tell us about your society or company." },
  { title: "The Pune desk reviews it", note: "The right person picks it up." },
  { title: "You hear back", note: "Within one business day." },
];

export default function ContactPage() {
  const reduce = !!useReducedMotion();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);
  const topic = topics.find((t) => t.value === formData.subject);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setErrorMsg("Unable to send right now. Please try again or call us directly.");
      }
    } catch {
      setErrorMsg("Network error while sending. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main>
      <section className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <Reveal>
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              Contact
            </span>
            <h1>
              Talk to <span style={{ color: "var(--cw-cyan)" }}>Castlewise.</span>
            </h1>
            <p className="cw-page-lead">
              Your trusted partner through every stage of redevelopment. Register.
              Explore. Succeed.
            </p>
            <ul className="mt-9 flex flex-wrap justify-center gap-3">
              {[
                { icon: Clock, t: "Reply within one business day" },
                { icon: MapPin, t: "Pune desk" },
                { icon: Phone, t: "Call or write, your choice" },
              ].map(({ icon: Icon, t }, i) => (
                <motion.li key={t} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
                  className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold" style={{ borderColor: tone(30) }}>
                  <Icon size={15} strokeWidth={2} style={{ color: "var(--cw-cyan)" }} aria-hidden="true" />{t}
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "1.5rem 0 4rem" }}>
        <div className="wrap">
          <Stagger className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
            {/* Left: ways to reach us, social links and what happens next */}
            <StaggerItem className="h-full">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] p-8 text-white md:p-10" style={{ background: "linear-gradient(155deg, #16306B 0%, #0E1D49 60%, #0A1436 100%)" }}>
                <motion.div aria-hidden="true" className="pointer-events-none absolute -inset-10"
                  style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "34px 34px" }}
                  animate={reduce ? undefined : { y: [0, 34] }} transition={{ duration: 7, repeat: Infinity, ease: "linear" }} />

                <div className="relative z-10">
                  <h2 className="text-2xl !text-[#0E1D49] !text-white md:text-[1.75rem]">Get in touch</h2>
                  <p className="mt-2 text-sm leading-6" style={{ color: "rgba(255,255,255,0.72)" }}>Call us, raise an enquiry or sign in to the portal.</p>

                  <div className="mt-7 grid gap-3">
                    {channels.map(({ icon: Icon, label, value, href, external }) => (
                      <a key={label} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-4 rounded-2xl p-4 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: "rgba(56,189,248,0.16)", color: "#7DD3FC" }}>
                          <Icon size={19} strokeWidth={1.85} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{label}</span>
                          <strong className="mt-0.5 block truncate text-[0.98rem] font-semibold text-white tabular">{value}</strong>
                        </span>
                        <ArrowUpRight size={17} className="shrink-0 opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Social links */}
                <div className="relative z-10 mt-10 border-t pt-8" style={{ borderColor: "rgba(255,255,255,0.14)" }}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">Follow Castlewise</h3>
                    <span className="inline-flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: "#7DD3FC" }} />}
                        <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "#7DD3FC" }} />
                      </span>
                      Updates and redevelopment stories
                    </span>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {socials.map(({ icon: Icon, label, handle, href, color }, i) => {
                      const active = hoveredSocial === label;
                      return (
                        <motion.li
                          key={label}
                          initial={reduce ? false : { opacity: 0, y: 18, scale: 0.96 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{ duration: 0.45, delay: 0.1 + i * 0.1, ease: "easeOut" }}
                        >
                          <motion.a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Castlewise on ${label} (opens in a new tab)`}
                            onHoverStart={() => setHoveredSocial(label)}
                            onHoverEnd={() => setHoveredSocial(null)}
                            onFocus={() => setHoveredSocial(label)}
                            onBlur={() => setHoveredSocial(null)}
                            whileHover={reduce ? undefined : { y: -4, scale: 1.02 }}
                            whileTap={reduce ? undefined : { scale: 0.97 }}
                            className="group relative flex items-center gap-3 overflow-hidden rounded-2xl p-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                            style={{
                              background: active ? `color-mix(in srgb, ${color} 22%, rgba(255,255,255,0.06))` : "rgba(255,255,255,0.07)",
                              border: `1px solid ${active ? color : "rgba(255,255,255,0.12)"}`,
                              boxShadow: active ? `0 10px 30px -10px ${color}` : "none",
                              transition: "background 0.25s, border-color 0.25s, box-shadow 0.25s",
                            }}
                          >
                            {/* Shine sweep on hover */}
                            {!reduce && (
                              <motion.span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12"
                                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)" }}
                                animate={{ x: active ? "480%" : "0%" }}
                                transition={{ duration: 0.7, ease: "easeInOut" }}
                              />
                            )}

                            <span
                              className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                              style={{
                                background: active ? color : "rgba(255,255,255,0.1)",
                                color: "#fff",
                                transition: "background 0.25s",
                              }}
                            >
                              {/* Idle pulse ring */}
                              {!reduce && (
                                <motion.span
                                  aria-hidden="true"
                                  className="absolute inset-0 rounded-xl"
                                  style={{ border: `1.5px solid ${color}` }}
                                  animate={{ scale: [1, 1.35], opacity: [0.55, 0] }}
                                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: i * 0.45 }}
                                />
                              )}
                              <motion.span
                                animate={reduce ? undefined : { rotate: active ? [0, -12, 10, 0] : 0 }}
                                transition={{ duration: 0.5 }}
                                className="grid place-items-center"
                              >
                                <Icon size={19} strokeWidth={1.85} aria-hidden="true" />
                              </motion.span>
                            </span>

                            <span className="relative min-w-0 flex-1">
                              <strong className="block text-sm font-semibold text-white">{label}</strong>
                              <span className="mt-0.5 block truncate text-xs" style={{ color: "rgba(255,255,255,0.62)" }}>{handle}</span>
                            </span>

                            <ArrowUpRight size={15} className="relative shrink-0 opacity-40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                          </motion.a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>

                <div className="relative z-10 mt-10 border-t pt-8" style={{ borderColor: "rgba(255,255,255,0.14)" }}>
                  <h3 className="text-base font-semibold text-white">What happens next</h3>
                  <ol className="relative mt-5 space-y-6">
                    <span aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-px" style={{ background: "rgba(255,255,255,0.18)" }} />
                    <motion.span aria-hidden="true" className="absolute left-[15px] top-3 w-px origin-top" style={{ background: "#7DD3FC", bottom: "0.75rem" }}
                      initial={{ scaleY: reduce ? 1 : 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: reduce ? 0 : 1.4, ease: "easeOut" }} />
                    {next.map((s, i) => (
                      <motion.li key={s.title} className="relative flex items-start gap-4"
                        initial={reduce ? false : { opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: 0.2 + i * 0.25 }}>
                        <span className="relative z-10 grid h-[31px] w-[31px] shrink-0 place-items-center rounded-full text-xs font-bold" style={{ background: "#0E1D49", border: "1.5px solid #7DD3FC", color: "#7DD3FC" }}>{i + 1}</span>
                        <span>
                          <strong className="block text-sm font-semibold text-white">{s.title}</strong>
                          <span className="mt-0.5 block text-sm leading-6" style={{ color: "rgba(255,255,255,0.68)" }}>{s.note}</span>
                        </span>
                      </motion.li>
                    ))}
                  </ol>

                  <div className="mt-9 flex flex-wrap gap-3">
                    <a href="https://platform.castlewise.in" target="_blank" rel="noopener noreferrer" className="cw-pill-btn cw-pill-btn--white-solid cw-pill-btn--sm">
                      Portal login<ArrowRight size={14} aria-hidden="true" />
                    </a>
                    <a href="#enquiry-form" className="cw-pill-btn cw-pill-btn--glass cw-pill-btn--sm">
                      Raise an enquiry<ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Right: the enquiry form */}
            <StaggerItem className="h-full">
              <div id="enquiry-form" className="cw-surface-card h-full scroll-mt-28 p-7 md:p-10">
                <h2 className="text-2xl">Send an enquiry</h2>
                <p className="mt-2 max-w-xl text-sm leading-6" style={{ color: "var(--cw-body)" }}>
                  Share your society or developer details and our Pune desk will reply within one business day.
                </p>

                <AnimatePresence mode="wait" initial={false}>
                  {submitted ? (
                    <motion.div key="done" role="status" initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                      className="mt-8 flex flex-col items-center rounded-2xl px-6 py-14 text-center" style={{ background: "var(--cw-emerald-soft)", color: "#065F46", border: "1px solid rgba(6,95,70,0.18)" }}>
                      <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
                        <circle cx={32} cy={32} r={28} fill="none" stroke="currentColor" strokeWidth={3} opacity={0.25} />
                        <motion.circle cx={32} cy={32} r={28} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 0.6 }} />
                        <motion.path d="M20 33l8 8 17-18" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.5 }} />
                      </svg>
                      <strong className="mt-5 block text-lg">Enquiry submitted</strong>
                      <span className="mt-2 max-w-sm text-sm leading-6">Thank you for reaching out. Our team will get back to you within one business day.</span>
                      <button type="button" onClick={() => setSubmitted(false)} className="mt-6 text-sm font-semibold underline underline-offset-4">Send another enquiry</button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" onSubmit={handleSubmit} className="mt-8 grid gap-6" aria-busy={isSubmitting} initial={false} exit={{ opacity: 0 }}>
                      <fieldset className="grid gap-3">
                        <legend className="mb-1 text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>What can we help with?</legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {topics.map(({ value, label, icon: Icon }) => (
                            <motion.label key={value} whileHover={reduce ? undefined : { y: -2 }} className="relative block cursor-pointer">
                              <input type="radio" name="subject" value={value} required checked={formData.subject === value} onChange={handleChange} className="peer sr-only" />
                              <span className="flex items-center gap-3 rounded-xl border bg-white px-4 py-3.5 text-sm font-semibold transition-all peer-checked:border-[var(--cw-cyan)] peer-checked:bg-[color-mix(in_srgb,var(--cw-cyan)_9%,white)] peer-checked:shadow-[0_0_0_3px_color-mix(in_srgb,var(--cw-cyan)_20%,transparent)] peer-focus-visible:ring-4 peer-focus-visible:ring-[color-mix(in_srgb,var(--cw-cyan)_30%,transparent)]"
                                style={{ borderColor: "var(--cw-border-strong)", color: "var(--cw-ink)" }}>
                                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ background: tone(14), color: "var(--cw-cyan)" }}>
                                  <Icon size={18} strokeWidth={1.85} aria-hidden="true" />
                                </span>
                                {label}
                              </span>
                            </motion.label>
                          ))}
                        </div>
                      </fieldset>

                      <div className="grid gap-5 md:grid-cols-2">
                        <label className="grid gap-2 text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                          <span>Full name</span>
                          <input type="text" name="name" required autoComplete="name" value={formData.name} onChange={handleChange} placeholder="e.g. Rajesh Kulkarni" className={FIELD} style={{ border: "1px solid var(--cw-border-strong)" }} />
                        </label>
                        <label className="grid gap-2 text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                          <span>Email address</span>
                          <input type="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange} placeholder="name@society.org" className={FIELD} style={{ border: "1px solid var(--cw-border-strong)" }} />
                        </label>
                      </div>

                      <label className="grid gap-2 text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                        <span>Message</span>
                        <textarea name="message" required rows={5} value={formData.message} onChange={handleChange}
                          placeholder={topic?.hint ?? "Tell us about your society location, flat count, or redevelopment stage..."}
                          className={`${FIELD} resize-y`} style={{ border: "1px solid var(--cw-border-strong)" }} />
                      </label>

                      {errorMsg && (
                        <p role="alert" className="rounded-xl px-4 py-3 text-sm font-medium" style={{ color: "var(--cw-rose)", background: "rgba(225,29,72,0.06)", border: "1px solid rgba(225,29,72,0.2)" }}>
                          {errorMsg}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                        <button type="submit" disabled={isSubmitting} className="cw-pill-btn cw-pill-btn--dark cw-pill-btn--lg">
                          {isSubmitting ? "Sending..." : "Send enquiry"}
                          <Send size={14} aria-hidden="true" />
                        </button>
                        <span className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--cw-muted)" }}>
                          <Clock size={14} aria-hidden="true" />Reply within one business day
                        </span>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </StaggerItem>
          </Stagger>

          {/* Map with the office address laid over it */}
          <Reveal className="mt-6 lg:mt-8">
            <div className="cw-surface-card relative overflow-hidden p-3">
              <div className="relative overflow-hidden rounded-[18px]">
                <iframe
                  title="Castlewise Pune Office Map"
                  src="https://www.google.com/maps?q=Shree+Vidyanand+Terraces+Society,+Dr+Ketkar+Rd,+Erandwane,+Pune,+Maharashtra+411004&output=embed"
                  className="block h-[380px] w-full border-0 md:h-[440px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a href="https://maps.google.com/?q=302,+Shree+Vidyanand+Terraces+Society,+Dr+Ketkar+Rd,+Erandwane,+Pune,+Maharashtra+411004" target="_blank" rel="noopener noreferrer"
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold shadow-sm" style={{ color: "var(--cw-ink)", border: "1px solid var(--cw-border)" }}>
                  <span>Open in Maps</span><ExternalLink size={12} aria-hidden="true" />
                </a>
                <div className="hidden max-w-sm rounded-2xl bg-white p-5 shadow-lg md:absolute md:bottom-4 md:left-4 md:block" style={{ border: "1px solid var(--cw-border)" }}>
                  <Address />
                </div>
              </div>
              <div className="p-4 md:hidden"><Address /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function Address() {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: "var(--cw-cyan-soft)", color: "var(--cw-cyan)" }}>
        <MapPin size={19} strokeWidth={1.85} aria-hidden="true" />
      </span>
      <div>
        <strong className="block text-[0.95rem]" style={{ color: "var(--cw-ink)" }}>Visit our office</strong>
        <p className="mt-1 text-sm leading-6" style={{ color: "var(--cw-muted)" }}>
          302, Shree Vidyanand Terraces Society, Dr Ketkar Rd, off Prabhat Road, near Kalmadi High School, Erandwane, Pune, Maharashtra 411004
        </p>
      </div>
    </div>
  );
}

