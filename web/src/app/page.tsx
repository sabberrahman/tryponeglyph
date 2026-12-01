import Moody from "@/components/moody/Moody";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

export default function Home() {
  return (
    <div className="page">
      <Header />

      <main className="hero">
        <Moody />
        <h1>History, set in stone.</h1>
        <p className="lede">A trusted record for every garment factory in Bangladesh.</p>
        <p className="hint">tap Moody</p>
      </main>

      <Footer />
    </div>
  );
}
