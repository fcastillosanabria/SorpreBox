import { motion } from "motion/react";
import { Gift, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <Gift className="text-primary w-8 h-8" />
          <span className="text-2xl font-bold tracking-tight text-dark">
            Sorpre<span className="text-primary">Box</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {["Catálogo", "Personalizar", "Testimonios", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              {item}
            </a>
          ))}
          <motion.a
            href="https://wa.me/51944780479?text=Hola%20SorpreBox%20%F0%9F%8E%81,%20me%20gustar%C3%ADa%20personalizar%20una%20caja%20sorpresa.%20%C2%BFPodr%C3%ADan%20ayudarme%3F"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors inline-flex items-center justify-center"
          >
            Comprar Ahora
          </motion.a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t border-gray-100 absolute w-full"
        >
          <div className="flex flex-col px-6 py-4 gap-4 shadow-xl">
            {["Catálogo", "Personalizar", "Testimonios", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-600 font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
  href="https://wa.me/51944780479?text=Hola,%20quisiera%20que%20me%20recomienden%20una%20caja%20según%20la%20ocasión%20🎁"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-primary text-white px-6 py-3 rounded-full font-semibold w-full flex items-center justify-center"
>
  Comprar Ahora
</a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
