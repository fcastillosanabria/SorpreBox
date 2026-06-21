import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Emotional } from "./components/Emotional";
import { Catalog } from "./components/Catalog";
import { Customizer } from "./components/Customizer";
import { Features } from "./components/Features";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Process } from "./components/Process";
import { FAQ } from "./components/FAQ";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { FloatingWidgets } from "./components/FloatingWidgets";

export default function App() {
  return (
    <div className="font-sans antialiased text-dark bg-soft min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <Emotional />
        <Catalog />
        <Customizer />
        <Features />
        <Gallery />
        <Testimonials />
        <Process />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <FloatingWidgets />
    </div>
  );
}
