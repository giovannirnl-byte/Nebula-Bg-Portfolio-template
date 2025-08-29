'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Aboutmesection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-900/20 to-black">
      {/* Backgrounds */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,96,1),rgba(54,31,62,0.6))]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent" />
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-10">
        
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-purple-500 shadow-lg flex-shrink-0"
        >
          <Image
            src="/me.jpg" // 🔹 coloca tu foto en /public/me.jpg
            alt="Personal photo"
            width={300}
            height={300}
            className="object-cover w-full h-full"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center md:text-left max-w-2xl"
        >
          {/* Nombre */}
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
            Giovanni Noriega
          </h1>

          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
            About Me
          </h2>

          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            I am a 23-year-old university student from Venezuela, currently studying Systems Engineering. 
            I have acquired programming knowledge through self-learning and I am just beginning my journey in the tech world. 
            I am eager to grow by contributing to small and medium-sized projects, where I can expand my skills and gain valuable experience. 
            I am fully available and flexible to work at any time.
          </p>

          {/* Extra Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-gray-300">
            <div>
              <h3 className="text-white font-semibold">Languages</h3>
              <p>English (Intermediate-Advanced)</p>
              <p>Spanish (Native)</p>
            </div>
            <div>
              <h3 className="text-white font-semibold">Origin</h3>
              <p>Venezuela</p>
            </div>
            <div>
              <h3 className="text-white font-semibold">Age</h3>
              <p>23</p>
            </div>
            <div>
              <h3 className="text-white font-semibold">Availability</h3>
              <p>Immediate</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
