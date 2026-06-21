import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "¿Cuánto demora la entrega?",
      a: "El tiempo estándar es de 24 a 48 horas. Sin embargo, también contamos con opciones de entrega express el mismo día para pedidos realizados antes de las 11 AM."
    },
    {
      q: "¿Puedo personalizar todos los productos de la caja?",
      a: "¡Sí! Puedes elegir desde el color de la caja, el tipo de lazo, hasta cada uno de los snacks, bebidas y detalles que irán dentro. También puedes agregar fotos polaroid."
    },
    {
      q: "¿Hacen entregas en Cañete?",
      a: "Por supuesto, llegamos a todo Cañete y alrededores. El costo de envío se calculará automáticamente al ingresar la dirección exacta por WhatsApp."
    },
    {
      q: "¿Qué métodos de pago aceptan?",
      a: "Aceptamos Yape, Plin, transferencias bancarias (BCP, BBVA, Interbank) y pagos con tarjeta de crédito/débito a través de link de pago seguro."
    },
    {
      q: "¿Puedo programar la entrega para una fecha específica?",
      a: "Sí, es lo más recomendable. Puedes hacer tu pedido con anticipación y nosotros nos encargaremos de entregarlo exactamente en la fecha que elijas."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-soft">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-gray-600 text-lg">
            Todo lo que necesitas saber antes de crear tu momento inolvidable.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-dark text-lg">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openIndex === index ? "rotate-180 text-primary" : ""}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
