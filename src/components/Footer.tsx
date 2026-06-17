export default function Footer() {
  return (
    <footer style={{ background: "#2c2c2c", padding: "3rem 0" }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span style={{ fontFamily: "Georgia, serif", letterSpacing: "0.15em", fontSize: "1.2rem", color: "#fdfaf7", fontWeight: 300 }}>
          NUBECCA
        </span>
        <p style={{ fontSize: "0.75rem", color: "#8a7d74", letterSpacing: "0.05em" }}>
          © {new Date().getFullYear()} Nubecca Medical. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: "2rem" }}>
          {[["Products", "#products"], ["Features", "#features"], ["Contact", "#contact"]].map(([label, href]) => (
            <a key={href} href={href} style={{ fontSize: "0.7rem", letterSpacing: "0.1em", color: "#8a7d74" }} className="hover:text-white transition-colors uppercase">
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
