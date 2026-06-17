const features = [
  {
    title: "CE & FDA Certified",
    description: "All Nubecca products meet international medical device standards — ready for regulatory approval in your market.",
  },
  {
    title: "OEM / ODM Available",
    description: "Customize product design, packaging, and branding to match your local market's preferences and regulations.",
  },
  {
    title: "Flexible MOQ",
    description: "We work with distributors at every scale. From regional pilots to nationwide rollouts, we grow with your business.",
  },
  {
    title: "Dedicated Support",
    description: "Your account manager speaks your language — English, Chinese, Spanish, and more — with multilingual documentation.",
  },
  {
    title: "Fast Logistics",
    description: "Consolidated shipping from our Taiwan hub with DDP options, reducing customs complexity for your team.",
  },
  {
    title: "Training & After-Sales",
    description: "We provide product training materials and warranty support to help you build trust with end consumers.",
  },
];

export default function Features() {
  return (
    <section id="features" style={{ background: "#f5ede3", padding: "100px 0" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.3em", color: "#9cad9c", marginBottom: "1rem" }} className="uppercase">
            Why Choose Nubecca
          </p>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 300, color: "#2c2c2c" }}>
            Partnership Benefits
          </h2>
          <div style={{ width: 40, height: 1, background: "#e8c8b8", margin: "1.5rem auto 0" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} style={{ borderTop: "1px solid #e8c8b8", paddingTop: "1.5rem" }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#e8c8b8", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
                <span style={{ fontSize: "0.75rem", color: "#8a7d74", fontFamily: "Georgia, serif" }}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", fontWeight: 400, color: "#2c2c2c", marginBottom: "0.6rem" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "0.875rem", color: "#8a7d74", lineHeight: 1.8 }}>
                {f.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div style={{ marginTop: "5rem", background: "#2c2c2c", padding: "2.5rem 3rem", display: "flex", flexWrap: "wrap", justifyContent: "space-around", gap: "2rem" }}>
          {[["15+", "Years Experience"], ["40+", "Countries Served"], ["200+", "Product SKUs"], ["98%", "Customer Retention"]].map(([num, label]) => (
            <div key={label} className="text-center">
              <div style={{ fontFamily: "Georgia, serif", fontSize: "2rem", color: "#e8c8b8", fontWeight: 300 }}>{num}</div>
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "#8a7d74", marginTop: "0.3rem" }} className="uppercase">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
