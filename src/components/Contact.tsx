"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ fullName: "", email: "", companyName: "", website: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ fullName: "", email: "", companyName: "", website: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    border: "none",
    borderBottom: "1px solid #e8c8b8",
    background: "transparent",
    padding: "0.75rem 0",
    fontSize: "0.9rem",
    color: "#2c2c2c",
    outline: "none",
    fontFamily: "Georgia, serif",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "0.65rem",
    letterSpacing: "0.2em",
    color: "#9cad9c",
    display: "block",
    marginBottom: "0.25rem",
  };

  return (
    <section id="contact" style={{ background: "#fdfaf7", padding: "100px 0" }}>
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row gap-16">
        {/* Left info */}
        <div className="md:w-2/5">
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.3em", color: "#9cad9c", marginBottom: "1rem" }} className="uppercase">
            Get in Touch
          </p>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 300, color: "#2c2c2c", marginBottom: "1.5rem" }}>
            Become a<br /><em style={{ fontStyle: "italic", color: "#8a7d74" }}>Nubecca Partner</em>
          </h2>
          <div style={{ width: 40, height: 1, background: "#e8c8b8", marginBottom: "1.5rem" }} />
          <p style={{ fontSize: "0.9rem", color: "#8a7d74", lineHeight: 1.9 }}>
            We welcome inquiries from medical device distributors, importers, and healthcare retailers worldwide.
            Tell us about your business and we'll get back to you within 2 business days.
          </p>
          <div style={{ marginTop: "2rem" }}>
            <p style={{ fontSize: "0.75rem", letterSpacing: "0.1em", color: "#2c2c2c", marginBottom: "0.25rem" }} className="uppercase">Email</p>
            <p style={{ fontSize: "0.9rem", color: "#8a7d74" }}>partner@nubecca.com</p>
          </div>
        </div>

        {/* Right form */}
        <div className="md:w-3/5">
          {status === "success" ? (
            <div style={{ background: "#e8f0e8", padding: "3rem", textAlign: "center", borderRadius: "2px" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#9cad9c", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.4rem", color: "#2c2c2c", fontWeight: 300, marginBottom: "0.75rem" }}>
                Thank You
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#8a7d74" }}>
                We've received your inquiry and will be in touch shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input style={inputStyle} name="fullName" value={form.fullName} onChange={handleChange} required placeholder="Jane Smith" />
                </div>
                <div>
                  <label style={labelStyle}>Email *</label>
                  <input style={inputStyle} name="email" type="email" value={form.email} onChange={handleChange} required placeholder="jane@company.com" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label style={labelStyle}>Company Name *</label>
                  <input style={inputStyle} name="companyName" value={form.companyName} onChange={handleChange} required placeholder="Global Medical Inc." />
                </div>
                <div>
                  <label style={labelStyle}>Company Website</label>
                  <input style={inputStyle} name="website" type="url" value={form.website} onChange={handleChange} placeholder="https://yourcompany.com" />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Message / Inquiry</label>
                <textarea
                  style={{ ...inputStyle, resize: "vertical", minHeight: "100px" }}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your market, the products you're interested in, and your expected order volume..."
                />
              </div>

              {status === "error" && (
                <p style={{ fontSize: "0.8rem", color: "#c0624a" }}>Something went wrong. Please try again or email us directly.</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                style={{
                  background: "#2c2c2c",
                  color: "#fdfaf7",
                  padding: "1rem 2.5rem",
                  fontSize: "0.75rem",
                  letterSpacing: "0.15em",
                  border: "none",
                  cursor: status === "loading" ? "not-allowed" : "pointer",
                  opacity: status === "loading" ? 0.6 : 1,
                  alignSelf: "flex-start",
                  fontFamily: "inherit",
                }}
                className="uppercase hover:opacity-80 transition-opacity"
              >
                {status === "loading" ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
