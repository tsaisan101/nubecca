export default function Hero() {
  return (
    <section
      style={{ background: "linear-gradient(135deg, #f5ede3 0%, #fdfaf7 50%, #e8d8cc 100%)", minHeight: "100vh" }}
      className="flex items-center justify-center pt-20"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 text-center md:text-left">
          <p style={{ fontSize: "0.75rem", letterSpacing: "0.25em", color: "#9cad9c", marginBottom: "1.5rem" }} className="uppercase">
            Premium Home Medical Devices
          </p>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: "300", lineHeight: 1.2, color: "#2c2c2c", marginBottom: "1.5rem" }}>
            Care That Feels<br />
            <em style={{ fontStyle: "italic", color: "#8a7d74" }}>Like Home</em>
          </h1>
          <p style={{ fontSize: "1rem", color: "#8a7d74", maxWidth: "420px", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            Nubecca designs thoughtful medical devices that bring professional-grade care into everyday family life — trusted by importers across Asia, Europe, and the Americas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#products"
              style={{ background: "#2c2c2c", color: "#fdfaf7", padding: "0.85rem 2.5rem", fontSize: "0.75rem", letterSpacing: "0.15em", display: "inline-block" }}
              className="uppercase hover:opacity-80 transition-opacity"
            >
              Explore Products
            </a>
            <a
              href="#contact"
              style={{ border: "1px solid #2c2c2c", color: "#2c2c2c", padding: "0.85rem 2.5rem", fontSize: "0.75rem", letterSpacing: "0.15em", display: "inline-block" }}
              className="uppercase hover:bg-black hover:text-white transition-colors"
            >
              Become a Partner
            </a>
          </div>
        </div>

        {/* Decorative visual */}
        <div className="flex-1 flex justify-center">
          <div style={{ position: "relative", width: 340, height: 420 }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: 260, height: 340, background: "#e8c8b8", borderRadius: "2px" }} />
            <div style={{ position: "absolute", bottom: 0, right: 0, width: 200, height: 260, background: "#9cad9c", opacity: 0.4, borderRadius: "2px" }} />
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
              width: 220, height: 280,
              background: "linear-gradient(160deg, #fdfaf7, #f5ede3)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              borderRadius: "2px"
            }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#e8c8b8", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8a7d74" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <p style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "#2c2c2c", fontWeight: 300, letterSpacing: "0.05em" }}>NUBECCA</p>
              <p style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "#9cad9c", marginTop: 4 }}>MEDICAL CARE</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
