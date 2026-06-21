import { motion } from "motion/react";
import { Check, Settings, Palette, Gift, Type, DollarSign } from "lucide-react";
import { useState } from "react";

export function Customizer() {
  const [activeTab, setActiveTab] = useState(0);
  const [sel, setSel] = useState({
    ocasion: "",
    color: "",
    productos: [],
    mensaje: "",
    presupuesto: "",
  });

  const tabs = [
    { icon: Settings, label: "Ocasión" },
    { icon: Palette, label: "Colores" },
    { icon: Gift, label: "Productos" },
    { icon: Type, label: "Mensaje" },
    { icon: DollarSign, label: "Presupuesto" },
  ];

  const ocasiones = ["Cumpleaños", "Aniversario", "Graduación", "Perdón", "Agradecimiento", "Otro"];
  const colores = [
    { nombre: "Rojo", hex: "#E24B4A" },
    { nombre: "Azul", hex: "#378ADD" },
    { nombre: "Verde", hex: "#639922" },
    { nombre: "Morado", hex: "#7F77DD" },
    { nombre: "Rosa", hex: "#D4537E" },
    { nombre: "Dorado", hex: "#EF9F27" },
  ];
  const productos = [
    "Chocolates", "Peluche", "Velas aromáticas", "Flores",
    "Globos", "Carta personalizada", "Fotos impresas", "Snacks",
  ];
  const presupuestos = ["S/ 50 – S/ 80", "S/ 80 – S/ 120", "S/ 120 – S/ 180", "S/ 200 a más"];

  const toggleProducto = (p) => {
    setSel((prev) => ({
      ...prev,
      productos: prev.productos.includes(p)
        ? prev.productos.filter((x) => x !== p)
        : [...prev.productos, p],
    }));
  };

  const enviarWhatsApp = () => {
    const texto =
      `🎁 *Nueva solicitud de caja personalizada*\n\n` +
      `📅 *Ocasión:* ${sel.ocasion || "No indicada"}\n` +
      `🎨 *Color:* ${sel.color || "No indicado"}\n` +
      `🛍️ *Productos:* ${sel.productos.length ? sel.productos.join(", ") : "No indicados"}\n` +
      `💬 *Mensaje:* ${sel.mensaje || "Sin mensaje"}\n` +
      `💰 *Presupuesto:* ${sel.presupuesto || "No indicado"}`;
    window.open(`https://wa.me/51944780479?text=${encodeURIComponent(texto)}`, "_blank");
  };

  return (
    <section id="personalizar" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Left: Interactive configurator */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="bg-soft p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20" />

              <div className="relative z-10">
                {/* Tabs */}
                <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                  {tabs.map((tab, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTab(idx)}
                      className={`flex flex-col items-center gap-2 min-w-[70px] transition-all duration-300 ${
                        activeTab === idx ? "text-primary" : "text-gray-400 hover:text-gray-600"
                      }`}
                    >
                      <div className={`p-3 rounded-2xl ${activeTab === idx ? "bg-primary/10 shadow-sm" : "bg-white"}`}>
                        <tab.icon className={`w-6 h-6 ${activeTab === idx ? "text-primary" : ""}`} />
                      </div>
                      <span className="text-xs font-semibold">{tab.label}</span>
                    </button>
                  ))}
                </div>

                {/* Panel */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50 min-h-[250px]">
                  <h4 className="font-bold text-lg mb-4 text-dark">
                    {activeTab === 0 && "Selecciona la ocasión"}
                    {activeTab === 1 && "Elige tu paleta favorita"}
                    {activeTab === 2 && "Agrega los productos"}
                    {activeTab === 3 && "Escribe tu mensaje"}
                    {activeTab === 4 && "Ajusta tu presupuesto"}
                  </h4>

                  {/* Tab 0 — Ocasión */}
                  {activeTab === 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {ocasiones.map((item) => (
                        <div
                          key={item}
                          onClick={() => setSel((p) => ({ ...p, ocasion: item }))}
                          className={`p-3 rounded-xl border-2 text-sm font-medium cursor-pointer transition-all flex justify-between items-center ${
                            sel.ocasion === item
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-100 text-gray-600 hover:border-gray-200"
                          }`}
                        >
                          {item}
                          {sel.ocasion === item && <Check className="w-4 h-4" />}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tab 1 — Colores */}
                  {activeTab === 1 && (
                    <div className="flex flex-wrap gap-5 pt-2">
                      {colores.map(({ nombre, hex }) => (
                        <div key={nombre} className="flex flex-col items-center gap-2">
                          <button
                            onClick={() => setSel((p) => ({ ...p, color: nombre }))}
                            style={{ backgroundColor: hex }}
                            className={`w-10 h-10 rounded-full transition-all ${
                              sel.color === nombre
                                ? "ring-4 ring-offset-2 ring-gray-400 scale-110"
                                : "hover:scale-105"
                            }`}
                          />
                          <span className="text-xs text-gray-500">{nombre}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tab 2 — Productos */}
                  {activeTab === 2 && (
                    <div className="grid grid-cols-2 gap-2">
                      {productos.map((p) => (
                        <div
                          key={p}
                          onClick={() => toggleProducto(p)}
                          className={`p-3 rounded-xl border-2 text-sm font-medium cursor-pointer transition-all flex justify-between items-center ${
                            sel.productos.includes(p)
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-100 text-gray-600 hover:border-gray-200"
                          }`}
                        >
                          {p}
                          {sel.productos.includes(p) && <Check className="w-4 h-4" />}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tab 3 — Mensaje */}
                  {activeTab === 3 && (
                    <textarea
                      value={sel.mensaje}
                      onChange={(e) => setSel((p) => ({ ...p, mensaje: e.target.value }))}
                      rows={5}
                      placeholder="Ej: Feliz cumpleaños amor, cada día a tu lado es un regalo..."
                      className="w-full p-3 rounded-xl border-2 border-gray-100 text-sm text-gray-700 resize-none focus:outline-none focus:border-primary transition-colors"
                    />
                  )}

                  {/* Tab 4 — Presupuesto */}
                  {activeTab === 4 && (
                    <div className="flex flex-wrap gap-3">
                      {presupuestos.map((op) => (
                        <button
                          key={op}
                          onClick={() => setSel((p) => ({ ...p, presupuesto: op }))}
                          className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                            sel.presupuesto === op
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-100 text-gray-600 hover:border-gray-200"
                          }`}
                        >
                          {op}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Step indicators */}
                <div className="flex gap-1.5 mt-4">
                  {tabs.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i <= activeTab ? "bg-primary" : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text and CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full w-fit">
              <Settings className="text-primary w-4 h-4" />
              <span className="text-sm font-semibold text-primary">Hazlo 100% tuyo</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-dark leading-tight">
              Diseña la sorpresa <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                exactamente como la imaginas
              </span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              No hay dos personas iguales, y sus regalos tampoco deberían serlo.
              Usa nuestro creador virtual para armar una caja única paso a paso.
            </p>

            <ul className="space-y-4 my-2">
              {[
                "Elige la ocasión y el estilo visual.",
                "Selecciona los productos que más le gusten.",
                "Agrega fotos impresas y un mensaje personal.",
                "Ajustamos las opciones a tu presupuesto ideal.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 p-1 rounded-full">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={enviarWhatsApp}
              className="mt-4 bg-dark text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-dark/20 w-fit hover:bg-gray-800 transition-colors flex items-center gap-3"
            >
              Crear mi caja ahora
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}