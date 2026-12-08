"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Layers,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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
              Talk to <span style={{ color: "var(--cw-cyan)" }}>CastleWise.</span>
            </h1>
            <p className="cw-page-lead">
              Your trusted partner through every stage of redevelopment. Register.
              Explore. Succeed.
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "0 0 3.5rem" }}>
        <div className="wrap">
          <Stagger className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            <StaggerItem className="h-full">
            <div
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-7 text-white md:p-9"
              style={{
                background:
                  "linear-gradient(155deg, #16306B 0%, #0E1D49 60%, #0A1436 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                  backgroundSize: "34px 34px",
                }}
              />

              <div className="relative z-10">
                <h2 className="text-2xl md:text-[1.75rem] text-white">Get in touch</h2>
                <p
                  className="mt-1.5 text-sm"
                  style={{ color: "rgba(255, 255, 255, 0.72)" }}
                >
                  Call us, raise an enquiry or sign in to the portal.
                </p>

                <div className="mt-6 grid gap-3">
                  <a
                    href="tel:+919923125299"
                    className="flex items-center gap-3.5 p-3.5 rounded-[14px] transition-colors"
                    style={{
                      background: "rgba(255, 255, 255, 0.07)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    <span
                      className="w-9 h-9 rounded-[10px] grid place-items-center shrink-0"
                      style={{
                        background: "rgba(56, 189, 248, 0.14)",
                        color: "#7DD3FC",
                      }}
                    >
                      <Phone size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <span
                        className="block text-[0.72rem]"
                        style={{ color: "rgba(255, 255, 255, 0.58)" }}
                      >
                        Phone
                      </span>
                      <strong className="text-[0.95rem] font-semibold text-white tabular">
                        +91 99231 25299
                      </strong>
                    </div>
                  </a>

                  <a
                    href="https://www.castlewise.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-[14px] transition-colors"
                    style={{
                      background: "rgba(255, 255, 255, 0.07)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    <span
                      className="w-9 h-9 rounded-[10px] grid place-items-center shrink-0"
                      style={{
                        background: "rgba(56, 189, 248, 0.14)",
                        color: "#7DD3FC",
                      }}
                    >
                      <Globe size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <span
                        className="block text-[0.72rem]"
                        style={{ color: "rgba(255, 255, 255, 0.58)" }}
                      >
                        Website
                      </span>
                      <strong className="text-[0.95rem] font-semibold text-white">
                        www.castlewise.in
                      </strong>
                    </div>
                  </a>

                  <a
                    href="https://platform.castlewise.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-[14px] transition-colors"
                    style={{
                      background: "rgba(255, 255, 255, 0.07)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    <span
                      className="w-9 h-9 rounded-[10px] grid place-items-center shrink-0"
                      style={{
                        background: "rgba(56, 189, 248, 0.14)",
                        color: "#7DD3FC",
                      }}
                    >
                      <Layers size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <span
                        className="block text-[0.72rem]"
                        style={{ color: "rgba(255, 255, 255, 0.58)" }}
                      >
                        Portal
                      </span>
                      <strong className="text-[0.95rem] font-semibold text-white">
                        platform.castlewise.in
                      </strong>
                    </div>
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap gap-3 mt-7">
                <a
                  href="https://platform.castlewise.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cw-pill-btn cw-pill-btn--white-solid cw-pill-btn--sm"
                >
                  Portal login
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
                <a
                  href="#enquiry-form"
                  className="cw-pill-btn cw-pill-btn--glass cw-pill-btn--sm"
                >
                  Raise an enquiry
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
            </StaggerItem>

            {/* Right White Card: Embedded Pune Google Map + Office Address */}
            <StaggerItem className="h-full">
            <div className="cw-surface-card p-3 flex flex-col h-full">
              <div className="relative rounded-[16px] overflow-hidden flex-1 min-h-[260px]">
                <iframe
                  title="CastleWise Pune Office Map"
                  src="https://www.google.com/maps?q=Shree+Vidyanand+Terraces+Society,+Dr+Ketkar+Rd,+Erandwane,+Pune,+Maharashtra+411004&output=embed"
                  className="w-full h-full min-h-[260px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://maps.google.com/?q=302,+Shree+Vidyanand+Terraces+Society,+Dr+Ketkar+Rd,+Erandwane,+Pune,+Maharashtra+411004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white shadow-sm"
                  style={{ color: "var(--cw-ink)", border: "1px solid var(--cw-border)" }}
                >
                  <span>Open in Maps</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-start gap-3 p-4">
                <span
                  className="w-9 h-9 rounded-[10px] grid place-items-center shrink-0 mt-0.5"
                  style={{ background: "var(--cw-cyan-soft)", color: "var(--cw-cyan)" }}
                >
                  <MapPin size={17} aria-hidden="true" />
                </span>
                <div>
                  <strong className="block text-[0.94rem]" style={{ color: "var(--cw-ink)" }}>
                    Visit our office
                  </strong>
                  <p className="text-sm mt-0.5" style={{ color: "var(--cw-muted)" }}>
                    302, Shree Vidyanand Terraces Society, Dr Ketkar Rd, off
                    Prabhat Road, near Kalmadi High School, Erandwane, Pune,
                    Maharashtra 411004
                  </p>
                </div>
              </div>
            </div>
            </StaggerItem>
          </Stagger>

          {/* Direct Enquiry Form */}
          <Reveal className="mt-6">
          <div id="enquiry-form" className="cw-surface-card p-7 md:p-9">
            <div className="max-w-2xl mb-6">
              <h2 className="text-2xl">Send an enquiry</h2>
              <p className="mt-1.5 text-sm" style={{ color: "var(--cw-body)" }}>
                Share your society or developer details and our Pune desk will
                reply within one business day.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                className="p-5 rounded-2xl flex items-start gap-3"
                style={{
                  background: "var(--cw-emerald-soft)",
                  color: "#065F46",
                  border: "1px solid rgba(6, 95, 70, 0.18)",
                }}
              >
                <CheckCircle2 size={20} className="shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block text-sm">Enquiry submitted</strong>
                  <span className="text-sm">
                    Thank you for reaching out. Our team will get back to you
                    within one business day.
                  </span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4" aria-busy={isSubmitting}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="grid gap-1.5 text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                    <span>Full name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Kulkarni"
                      className="w-full px-3.5 py-2.5 rounded-xl text-[0.93rem] font-normal bg-white"
                      style={{ border: "1px solid var(--cw-border-strong)" }}
                    />
                  </label>

                  <label className="grid gap-1.5 text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                    <span>Email address</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@society.org"
                      className="w-full px-3.5 py-2.5 rounded-xl text-[0.93rem] font-normal bg-white"
                      style={{ border: "1px solid var(--cw-border-strong)" }}
                    />
                  </label>

                  <label className="grid gap-1.5 text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                    <span>Topic</span>
                    <select
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl text-[0.93rem] font-normal bg-white"
                      style={{ border: "1px solid var(--cw-border-strong)" }}
                    >
                      <option value="">Select a topic</option>
                      <option value="society-enquiry">Society redevelopment</option>
                      <option value="developer-enquiry">Developer verification</option>
                      <option value="consultant">PMC / Consultant onboarding</option>
                      <option value="support">Portal support</option>
                    </select>
                  </label>
                </div>

                <label className="grid gap-1.5 text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                  <span>Message</span>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your society location, flat count, or redevelopment stage..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-[0.93rem] font-normal bg-white resize-y"
                    style={{ border: "1px solid var(--cw-border-strong)" }}
                  />
                </label>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-sm font-medium px-3.5 py-2.5 rounded-xl"
                    style={{
                      color: "var(--cw-rose)",
                      background: "rgba(225, 29, 72, 0.06)",
                      border: "1px solid rgba(225, 29, 72, 0.2)",
                    }}
                  >
                    {errorMsg}
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cw-pill-btn cw-pill-btn--dark"
                  >
                    {isSubmitting ? "Sending..." : "Send enquiry"}
                    <Send size={14} aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
