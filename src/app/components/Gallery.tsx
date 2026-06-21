import { motion } from "motion/react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";

export function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1592903297149-37fb25202dfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwYm94JTIwYWVzdGhldGljfGVufDF8fHx8MTc4MTkyNzgyNnww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1758691031562-2b8caa832d0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBvcGVuaW5nJTIwZ2lmdCUyMHNtaWxpbmd8ZW58MXx8fHwxNzgxOTI3ODI2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1562804698-732e972e46e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGNha2UlMjBhbmQlMjBnaWZ0c3xlbnwxfHx8fDE3ODE5Mjc4MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1758874090031-fe4abfca8224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGhhcHB5JTIwc3VycHJpc2UlMjBwcmVzZW50fGVufDF8fHx8MTc4MTkyNzgyNnww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1674620213535-9b2a2553ef40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZ2lmdCUyMGJveCUyMHJpYmJvbnxlbnwxfHx8fDE3ODE5Mjc4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1763951778440-13af353b122a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRzJTIwY2VsZWJyYXRpbmclMjBiaXJ0aGRheSUyMHBhcnR5fGVufDF8fHx8MTc4MTkyNzgyOXww&ixlib=rb-4.1.0&q=80&w=1080"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Momentos SorpreBox
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Únete a cientos de personas que ya han convertido un día normal en un recuerdo extraordinario.
          </p>
        </div>

        <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
          <Masonry gutter="1.5rem">
            {images.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="overflow-hidden rounded-2xl cursor-pointer group relative"
              >
                <img
                  src={src}
                  alt={`Momento SorpreBox ${i + 1}`}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <a
                  href="https://drive.google.com/file/d/1SGkScZ9MMYDpMPqQJtyG_XaWhpTJK_NO/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                >
                  <span className="text-white font-bold bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30">
                    Ver más
                  </span>
                </a>
              </motion.div>
            ))}
          </Masonry>
        </ResponsiveMasonry>
      </div>
    </section>
  );
}
