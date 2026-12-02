import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Hero from "@/components/landing/Hero";
import "./hero.css";

export default function Home() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
