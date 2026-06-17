import Image from "next/image";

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

        {/* Product image */}
        <div className="flex-1 flex justify-center">
          <div style={{ position: "relative", width: "100%", maxWidth: 500, borderRadius: "4px", overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.10)" }}>
            <Image
              src="/母嬰-商品ＤＭ_3_1025_01.jpg"
              alt="Nubecca Baby & Infant Product Line"
              width={500}
              height={620}
              style={{ width: "100%", height: "auto", display: "block" }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
