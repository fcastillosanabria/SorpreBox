import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";

export function FloatingWidgets() {
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past hero section (approx 600px)
      setShowStickyCTA(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/51944780479?text=Hola,%20SorpreBox,%20quiero%20información%20sobre%20sus%20cajas%20personalizadas%20🎁"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="hidden md:flex fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl items-center justify-center cursor-pointer group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-dark text-sm font-bold px-3 py-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          ¡Hola! ¿Te ayudamos?
        </span>
      </motion.a>

      {/* Sticky Mobile CTA (Bottom) */}
      <AnimatePresence>
        {showStickyCTA && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] p-4 md:hidden flex items-center justify-between"
          >
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 font-semibold">Cajas desde</span>
              <span className="text-lg font-bold text-dark">S/ 95.00</span>
            </div>

            <a
              href="https://wa.me/51944780479?text=Hola,%20quiero%20comprar%20una%20caja"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-3 rounded-full font-bold text-sm shadow-md flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              Comprar ahora
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
