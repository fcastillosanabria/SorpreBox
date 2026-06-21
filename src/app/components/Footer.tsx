import { Gift, Instagram, Facebook, MapPin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Gift className="text-primary w-8 h-8" />
              <span className="text-2xl font-bold tracking-tight text-dark">
                Sorpre<span className="text-primary">Box</span>
              </span>
            </div>
            <p className="text-gray-500 max-w-sm mb-8">
              "Regalos que crean momentos" <br />
              Nos especializamos en convertir emociones en detalles tangibles. 
              Cada caja es armada con amor, pensando en esa persona especial.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors">
                {/* TikTok icon fallback to MessageCircle or standard text if missing from lucide */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                  <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-dark text-lg mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-4">
              {["Inicio", "Catálogo", "Personalizar", "Testimonios", "Preguntas Frecuentes"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-500 hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-dark text-lg mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500">
                <MessageCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>+51 944 780 479<br/>(Solo WhatsApp)</span>
              </li>
              <li className="flex items-start gap-3 text-gray-500">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span>Cañete, Lima, Perú<br/>(Entregas a domicilio)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {new Date().getFullYear()} SorpreBox. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-primary transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
