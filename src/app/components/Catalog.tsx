import { motion } from "motion/react";
import { ShoppingBag } from "lucide-react";

const catalogItems = [
  {
    id: 1,
    name: "Caja Cumpleaños Premium",
    description: "La celebración perfecta en una caja. Incluye mini pastel, globos, chocolates y tarjeta personalizada.",
    price: "S/ 120.00",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGdpZnQlMjBib3glMjBwcmVtaXVtfGVufDF8fHx8MTc4MTkyNzc4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    id: 2,
    name: "Caja Amor Eterno",
    description: "Detalles románticos para sorprender. Rosas eternas, vino, bombones y peluche de colección.",
    price: "S/ 150.00",
    image: "https://images.unsplash.com/photo-1548094967-e25a127d1f6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGdpZnQlMjBib3glMjByZWQlMjByb3NlcyUyMGNob2NvbGF0ZXN8ZW58MXx8fHwxNzgxOTI3Nzg1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-pink-500/20 to-red-500/20"
  },
  {
    id: 3,
    name: "Caja Graduación",
    description: "Celebra su gran logro. Taza personalizada, birrete de chocolate, diploma y snacks premium.",
    price: "S/ 95.00",
    image: "https://images.unsplash.com/photo-1589948516895-db76617cb753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwZ2lmdCUyMGJveCUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc4MTkyNzc4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-amber-500/20 to-orange-500/20"
  },
  {
    id: 4,
    name: "Caja Baby Shower",
    description: "Dulce bienvenida al mundo. Mantita suave, peluche, productos de cuidado y tarjeta tierna.",
    price: "S/ 140.00",
    image: "https://images.unsplash.com/photo-1654894811891-3d291baaa011?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwc2hvd2VyJTIwZ2lmdCUyMGJveCUyMGN1dGV8ZW58MXx8fHwxNzgxOTI3Nzg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-teal-500/20 to-emerald-500/20"
  },
  {
    id: 5,
    name: "Caja Empresarial",
    description: "Agradece a tu equipo o clientes. Taza térmica, café de especialidad, libreta y lapicero elegante.",
    price: "S/ 110.00",
    image: "https://images.unsplash.com/photo-1760804876250-605a3cd49ede?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBnaWZ0JTIwYm94JTIwZWxlZ2FudCUyMGJsYWNrfGVufDF8fHx8MTc4MTkyNzc4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-gray-500/20 to-slate-500/20"
  }
];

export function Catalog() {
  return (
    <section id="catálogo" className="py-24 bg-soft">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-dark mb-4"
          >
            Nuestras Colecciones
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Encuentra la caja perfecta para cada ocasión. Todas nuestras opciones pueden ser personalizadas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {catalogItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-tr ${item.color} opacity-40 z-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-dark shadow-sm">
                  Desde {item.price}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">{item.description}</p>

                <a
                  href={`https://wa.me/51944780479?text=${encodeURIComponent(
                    `Hola, estoy interesado en:

📦 Producto: ${item.name}
💰 Precio: ${item.price}
📝 Descripción: ${item.description}

¿Podrían darme más información?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gray-50 hover:bg-primary text-gray-800 hover:text-white border border-gray-200 hover:border-primary py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 group/btn"
                >
                  Comprar Ahora
                  <ShoppingBag className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
