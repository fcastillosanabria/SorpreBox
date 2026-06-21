import { motion } from "motion/react";
import { Star, Truck, Settings, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import heroImg from "../../imports/Gemini_Generated_Image_d1eem6d1eem6d1ee.png";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center bg-gradient-to-b from-soft to-white">
      {/* Background Particles (Simulated) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-primary/10 rounded-full blur-xl"
            style={{
              width: Math.random() * 200 + 50,
              height: Math.random() * 200 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 w-fit">
              <Star className="text-accent w-4 h-4 fill-accent" />
              <span className="text-sm font-medium text-gray-700">Regalos que crean momentos</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-dark leading-[1.1] tracking-tight">
              Regalos que crean <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                momentos inolvidables
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed max-w-xl font-medium">
              Sorprende a las personas que más quieres con cajas personalizadas diseñadas especialmente para cada ocasión.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/51944780479?text=Hola,%20más%20información%20sobre%20las%20cajas%20personalizadas%20🎁"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-primary/30 flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  Comprar ahora <Heart className="w-5 h-5 fill-white/20" />
                </motion.button>
              </a>
              <a
                href="https://wa.me/51944780479?text=Hola,%20quiero%20personalizar%20mi%20caja"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-dark border-2 border-gray-100 px-8 py-4 rounded-full font-bold text-lg shadow-sm flex items-center justify-center gap-2 hover:border-gray-200 transition-colors"
                >
                  Personalizar mi caja <Settings className="w-5 h-5" />
                </motion.button>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-gray-100 mt-2">
              <div className="flex flex-col gap-1">
                <div className="flex text-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent" />)}
                </div>
                <span className="text-sm font-semibold text-gray-700">+500 clientes felices</span>
              </div>
              <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Truck className="w-5 h-5 text-primary" />
                Entrega rápida
              </div>
              <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Settings className="w-5 h-5 text-primary" />
                Personalización total
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative"
          >
            {/* The Floating Box Animation */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-primary/20"
            >
              <ImageWithFallback
                src={heroImg}
                alt="Caja sorpresa abierta con elementos brillantes saliendo"
                className="w-full h-auto object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none rounded-2xl"></div>
            </motion.div>

            {/* Background Glow for Image */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary blur-3xl opacity-30 scale-110 -z-10 rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
