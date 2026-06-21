import { motion } from "motion/react";
import { MessageCircle, Image as ImageIcon } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="relative py-32 bg-dark overflow-hidden flex items-center justify-center text-center px-6 min-h-[70vh]">
      {/* Background Effect */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary to-secondary rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-3xl flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight"
        >
          ¿Listo para sorprender <br /> a alguien?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-300 mb-10 max-w-2xl font-medium"
        >
          No dejes pasar la oportunidad de crear un recuerdo que durará para siempre.
          Escríbenos ahora y empecemos a diseñar tu caja ideal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <motion.a
            href="https://wa.me/51944780479?text=Hola%20SorpreBox,%20quiero%20información%20sobre%20sus%20cajas%20personalizadas%20🎁"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-[#25D366]/20 flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition-colors"
          >
            <MessageCircle className="w-6 h-6" />
            Comprar por WhatsApp
          </motion.a>

          <motion.a
            href="https://drive.google.com/file/d/1TvMGRUh5hGFZYkI5NBds5DKWCJz1w-4A/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 text-white border border-white/20 backdrop-blur-sm px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
          >
            <ImageIcon className="w-5 h-5" />
            Ver catálogo completo
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
