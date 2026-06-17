const products = [
  {
    title: "Respiratory Care",
    subtitle: "Breathing & Oxygen",
    description: "Nebulizers, peak flow meters, and oxygen concentrators designed for comfortable home use across all age groups.",
    color: "#f5ede3",
    accent: "#e8c8b8",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8a7d74" strokeWidth="1.2">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: "Cardiovascular",
    subtitle: "Heart & Blood Pressure",
    description: "Clinically accurate blood pressure monitors and ECG devices — hospital precision engineered for everyday home monitoring.",
    color: "#eee8e0",
    accent: "#d4b8a8",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8a7d74" strokeWidth="1.2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "Mobility & Rehabilitation",
    subtitle: "Recovery & Movement",
    description: "Ergonomic supports, TENS units, and rehabilitation aids that help families recover with dignity and independence.",
    color: "#e8f0e8",
    accent: "#9cad9c",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7a9a7a" strokeWidth="1.2">
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v6M9 10l3 3 3-3M9 21h6M12 13v8" />
      </svg>
    ),
  },
  {
    title: "Maternal & Baby Care",
    subtitle: "Gentle & Safe",
    description: "From prenatal monitoring to infant thermometers — gentle, certified devices built around the needs of new families.",
    color: "#f0e8f0",
    accent: "#c8aac8",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9a7a9a" strokeWidth="1.2">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" strokeLinecap="round" />
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function ProductLines() {
  return (
    <section id="products" style={{ background: "#fdfaf7", padding: "100px 0" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.3em", color: "#9cad9c", marginBottom: "1rem" }} className="uppercase">
            Our Collections
          </p>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 300, color: "#2c2c2c" }}>
            Product Lines
          </h2>
          <div style={{ width: 40, height: 1, background: "#e8c8b8", margin: "1.5rem auto 0" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((p) => (
            <div
              key={p.title}
              style={{ background: p.color, padding: "2.5rem", borderRadius: "2px", transition: "transform 0.3s, box-shadow 0.3s" }}
              className="group hover:-translate-y-1 hover:shadow-lg cursor-default"
            >
              <div style={{ width: 56, height: 56, background: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                {p.icon}
              </div>
              <p style={{ fontSize: "0.65rem", letterSpacing: "0.25em", color: "#8a7d74", marginBottom: "0.5rem" }} className="uppercase">
                {p.subtitle}
              </p>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.4rem", fontWeight: 400, color: "#2c2c2c", marginBottom: "0.75rem" }}>
                {p.title}
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#8a7d74", lineHeight: 1.8 }}>
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
