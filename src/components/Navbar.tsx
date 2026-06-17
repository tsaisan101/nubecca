"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={{ background: "#fdfaf7", borderBottom: "1px solid #e8c8b8" }} className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" style={{ fontFamily: "Georgia, serif", letterSpacing: "0.15em", fontSize: "1.4rem", color: "#2c2c2c", fontWeight: "300" }}>
          NUBECCA
        </a>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-10">
          {[["Products", "#products"], ["Features", "#features"], ["Contact", "#contact"]].map(([label, href]) => (
            <a
              key={href}
              href={href}
              style={{ fontSize: "0.8rem", letterSpacing: "0.12em", color: "#8a7d74" }}
              className="hover:opacity-60 transition-opacity uppercase"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <div style={{ width: 22, height: 1.5, background: "#2c2c2c", marginBottom: 5 }} />
          <div style={{ width: 22, height: 1.5, background: "#2c2c2c", marginBottom: 5 }} />
          <div style={{ width: 22, height: 1.5, background: "#2c2c2c" }} />
        </button>
      </div>

      {open && (
        <div style={{ background: "#fdfaf7", borderTop: "1px solid #e8c8b8" }} className="md:hidden px-6 py-4 flex flex-col gap-4">
          {[["Products", "#products"], ["Features", "#features"], ["Contact", "#contact"]].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} style={{ fontSize: "0.85rem", letterSpacing: "0.1em", color: "#8a7d74" }} className="uppercase">
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
