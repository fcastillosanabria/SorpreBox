import { motion } from "motion/react";
import { PackageSearch, Settings2, CheckCircle2, HeartHandshake } from "lucide-react";

export function Process() {
  const steps = [
    {
      icon: PackageSearch,
      title: "Elige tu caja",
      desc: "Selecciona el tipo de caja según la ocasión especial."
    },
    {
      icon: Settings2,
      title: "Personalízala",
      desc: "Agrega productos, fotos y un mensaje desde el corazón."
    },
    {
      icon: CheckCircle2,
      title: "Confirma",
      desc: "Revisa tu pedido y elige la fecha de entrega ideal."
    },
    {
      icon: HeartHandshake,
      title: "Recibe sonrisas",
      desc: "Entregamos la sorpresa en sus manos por ti."
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            ¿Cómo funciona?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Hacer feliz a alguien es muy sencillo. Nosotros nos encargamos del resto.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center border-4 border-soft shadow-xl mb-6 relative group-hover:border-primary transition-colors duration-300">
                  <step.icon className="w-10 h-10 text-primary" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-dark text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm max-w-[200px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <motion.a
            href={`https://wa.me/51944780479?text=${encodeURIComponent(
              "Hola, quiero empezar mi pedido 🎁. ¿Me pueden ayudar a elegir la mejor caja según la ocasión?"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-primary/30 hover:bg-primary/90 transition-colors inline-flex items-center justify-center"
          >
            Empezar mi pedido
          </motion.a>
        </div>
      </div>
    </section>
  );
}
