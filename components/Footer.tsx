'use client'

import { motion } from 'framer-motion'
import { Mail, FileText } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-yellow mb-8"
        >
          Zapisz się na szkolenie
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-yellow mb-6"
        >
          Kontakt
        </motion.h3>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center gap-4 mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex items-center gap-2"
          >
            <Mail className="text-yellow" size={24} />
            <span className="text-lg">Inteligentna automatyzacja procesów biznesowych</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="border-t border-gray-700 pt-8 mt-8"
        >
          <p className="mb-4">© 2025 Inteligentna automatyzacja procesów biznesowych</p>
          <motion.a
            whileHover={{ scale: 1.05, color: '#FFC107' }}
            href="#regulamin"
            className="inline-flex items-center gap-2 text-yellow hover:underline"
          >
            <FileText size={20} />
            Regulamin programu szkoleniowego
          </motion.a>
        </motion.div>
      </div>
    </footer>
  )
}
