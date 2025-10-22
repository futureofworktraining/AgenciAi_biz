'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const questions = [
  'Czy chcesz wiedzieć jak obecnie podchodzi się do budowy inteligentnej automatyzacji procesów biznesowych z uwzględnieniem specyfiki średnich i dużych firm?',
  'Czy chcesz wiedzieć jak obecnie buduje się agentów AI z wykorzystaniem platform wiodących dostawców (Microsoft, UiPath)?',
  'Czy chcesz wiedzieć jak łączyć agentów AI z istniejącym w Twojej firmie ekosystemem rozwiązań IT?',
  'Czy chcesz wiedzieć jak testować i skalować rozwiązania inteligentne w swojej firmie?',
]

export default function Checklist() {
  return (
    <section className="py-20 bg-gradient-to-br from-yellow/10 via-yellow/20 to-yellow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 relative pb-4"
        >
          Czy ten program jest dla mnie?
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <div className="bg-gray-50 p-8 md:p-12 rounded-2xl max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-center text-red mb-8"
          >
            Jeżeli odpowiesz chociaż raz &quot;TAK&quot; na poniższe pytania,
            <br />
            to powinieneś uczestniczyć w naszym programie
          </motion.h3>

          <ul className="space-y-4">
            {questions.map((question, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="flex items-start gap-4 p-6 bg-white rounded-lg border-l-4 border-yellow shadow-md"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                >
                  <CheckCircle2 className="text-red flex-shrink-0" size={28} />
                </motion.div>
                <span className="text-lg text-black">{question}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
