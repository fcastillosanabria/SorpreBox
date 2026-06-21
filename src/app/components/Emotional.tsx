import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function Emotional() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.img
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1758874089961-e52549c294c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlcnNvbiUyMG9wZW5pbmclMjBnaWZ0JTIwYm94JTIwc3VycHJpc2V8ZW58MXx8fHwxNzgxOTI3NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Reacción feliz abriendo regalo"
                className="w-full h-80 object-cover rounded-2xl shadow-lg mt-8"
              />
              <motion.img
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                src="https://images.unsplash.com/photo-1501901609772-df0848060b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBoYXBweSUyMHNtaWxpbmclMjBjZWxlYnJhdGluZyUyMHN1cnByaXNlfGVufDF8fHx8MTc4MTkyNzc2OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Pareja feliz celebrando"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
            {/* Decorative element */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 0.4 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-2xl"
            >
              <div className="bg-pink-100 p-4 rounded-full">
                <Heart className="w-8 h-8 text-secondary fill-secondary" />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 flex flex-col gap-6"
          >
            <h2 className="text-4xl lg:text-5xl font-extrabold text-dark leading-tight">
              No regales objetos. <br />
              <span className="text-secondary">Regala emociones.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              Ese instante de sorpresa, los ojos que brillan y la sonrisa inevitable.
              En SorpreBox no armamos simples cajas; diseñamos momentos que quedarán
              grabados para siempre en la memoria de quienes más quieres.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              Imagina la reacción de esa persona especial cuando reciba algo pensado
              exclusivamente para ella, lleno de sus cosas favoritas y un mensaje
              desde el corazón.
            </p>
            <div className="pt-4">
              <motion.a
                href="https://wa.me/51944780479?text=Hola,%20quiero%20crear%20una%20memoria%20especial%20🎁"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-primary font-bold text-lg flex items-center gap-2 hover:text-primary/80 transition-colors"
              >
                Crear una memoria hoy →
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
