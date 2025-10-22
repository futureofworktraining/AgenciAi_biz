'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'

export default function Hero() {
  return (
    <section id="start" className="mt-16 py-24 bg-gradient-to-br from-yellow via-yellow-dark to-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-semibold text-black mb-4"
        >
          Program szkoleniowy:
        </motion.h2>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-extrabold text-black mb-6 leading-tight"
        >
          AI w automatyzacji procesów<br />
          w średnich i dużych firmach
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl md:text-3xl font-semibold text-black mb-12"
        >
          LLM i Agenci AI w praktyce
        </motion.h2>

        <div className="flex flex-col md:flex-row justify-center gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Calendar className="text-red" size={24} />
              <strong className="text-red text-lg">Startujemy już</strong>
            </div>
            <div className="text-3xl font-bold text-black">6 listopada</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="text-red" size={24} />
              <strong className="text-red text-lg">Zapisy do</strong>
            </div>
            <div className="text-3xl font-bold text-black">3 listopada</div>
          </motion.div>
        </div>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(220, 53, 69, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          href="#kontakt"
          className="inline-block bg-red text-white px-12 py-4 text-xl font-bold rounded-full transition-all hover:bg-red-dark"
        >
          Dołącz do nas!
        </motion.a>
      </div>
    </section>
  )
}
