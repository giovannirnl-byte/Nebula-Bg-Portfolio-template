"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const BOT_TOKEN = "TU_TOKEN"; // cámbialo
    const CHAT_ID = "TU_CHAT_ID"; // cámbialo

    const text = `
📩 Nuevo mensaje desde tu portafolio:

👤 Nombre: ${formData.nombre}
📧 Email: ${formData.email}
📌 Asunto: ${formData.asunto}
💬 Mensaje: ${formData.mensaje}
`;

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    });

    alert("✅ Mensaje enviado a tu Telegram");
    setFormData({ nombre: "", email: "", asunto: "", mensaje: "" });
  };

  // 📧 Copiar correo al portapapeles con notificación
  const copyEmail = async () => {
    await navigator.clipboard.writeText("tuemail@correo.com");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <section className="py-12 md:py-20 px-4 relative">
      {/* BARRA LATERAL DERECHA */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: sidebarOpen ? "0%" : "100%" }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="fixed top-1/2 right-0 -translate-y-1/2 flex flex-col items-center rounded-l-2xl shadow-xl z-40 p-4 gap-6"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(17,24,39,0.7), rgba(0,0,0,1))",
        }}
      >
        {/* Íconos */}
        <a href="https://discord.com" target="_blank" rel="noopener noreferrer">
          <MessageCircle className="text-white w-7 h-7 hover:scale-110 transition-transform" />
        </a>

        <button onClick={copyEmail}>
          <Mail className="text-white w-7 h-7 hover:scale-110 transition-transform" />
        </button>

        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
          <Linkedin className="text-white w-7 h-7 hover:scale-110 transition-transform" />
        </a>

        {/* BOTÓN DE PLIEGUE PEGADO */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute top-1/2 -left-6 transform -translate-y-1/2 text-white p-2 rounded-l-2xl shadow-lg"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(17,24,39,0.7), rgba(0,0,0,1))",
          }}
        >
          {sidebarOpen ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </motion.div>

      {/* TOAST DE NOTIFICACIÓN */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 bg-neutral-900 text-white px-4 py-2 rounded-lg shadow-lg text-sm z-50"
          >
            📧 Email copiado
          </motion.div>
        )}
      </AnimatePresence>

      {/* FORMULARIO */}
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-8"
        >
          Contact me!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-300 mb-10"
        >
          Have a project in mind? Let me know and we will create something
          awesome together.
        </motion.p>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col gap-4 shadow-lg max-w-xl mx-auto"
        >
          <input
            type="text"
            name="nombre"
            placeholder="Your name"
            value={formData.nombre}
            onChange={handleChange}
            className="p-3 rounded-xl bg-neutral-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-400 outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-xl bg-neutral-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-400 outline-none"
            required
          />
          <input
            type="text"
            name="asunto"
            placeholder="Subject"
            value={formData.asunto}
            onChange={handleChange}
            className="p-3 rounded-xl bg-neutral-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-400 outline-none"
          />
          <textarea
            name="mensaje"
            placeholder="Write your message..."
            value={formData.mensaje}
            onChange={handleChange}
            className="p-3 rounded-xl bg-neutral-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-400 outline-none h-32 resize-none"
            required
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-orange-400 to-pink-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300 shadow-md"
          >
            🚀 Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
