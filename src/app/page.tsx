import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductLines from "@/components/ProductLines";
import Features from "@/components/Features";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductLines />
      <Features />
      <Contact />
      <Footer />
    </main>
  );
}
