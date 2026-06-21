import { motion } from "motion/react";
import { Settings, Sparkles, Truck, HeartHandshake, ShieldCheck } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Settings,
      title: "Personalización total",
      description: "Tú decides cada detalle. Desde el color del lazo hasta el último dulce incluido.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Sparkles,
      title: "Diseños exclusivos",
      description: "Empaques premium que parecen de revista. La primera impresión será inolvidable.",
      color: "bg-pink-100 text-pink-600"
    },
    {
      icon: Truck,
      title: "Entrega rápida",
      description: "Entregas seguras y puntuales para que la sorpresa llegue en el momento perfecto.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: HeartHandshake,
      title: "Atención personalizada",
      description: "Te asesoramos por WhatsApp en cada paso para armar el regalo ideal.",
      color: "bg-amber-100 text-amber-600"
    },
    {
      icon: ShieldCheck,
      title: "Calidad garantizada",
      description: "Solo trabajamos con marcas premium y productos frescos de la más alta calidad.",
      color: "bg-emerald-100 text-emerald-600"
    }
  ];

  return (
    <section className="py-24 bg-soft">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            ¿Por qué elegir SorpreBox?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Nos obsesionan los detalles tanto como a ti. Hacemos que regalar sea fácil, seguro y espectacular.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
