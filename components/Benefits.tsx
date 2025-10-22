'use client'

import { motion } from 'framer-motion'
import { Brain, Database, FileText } from 'lucide-react'

const benefits = [
  {
    icon: FileText,
    title: 'Agentów AI analizujących regulaminy i procedury firmowe',
    description:
      'Analogiczne rozwiązania będziesz mógł wykorzystać wszędzie tam, gdzie masz zgromadzone dokumenty i potrzebujesz pozyskać z nich określone informacje, a następnie je przeanalizować',
  },
  {
    icon: Database,
    title: 'Rozwiązania AI mające dostęp do danych z systemów ERP/CRM',
    description:
      'Analogiczne rozwiązania będziesz mógł wykorzystać wszędzie tam, gdzie masz zgromadzone dane w systemach firmowych i potrzebujesz dokonać ich pogłębionej analizy.',
  },
  {
    icon: Brain,
    title: 'Rozwiązanie AI do przetwarzania dokumentów',
    description:
      'Analogiczne rozwiązania będziesz mógł wykorzystać wszędzie tam, gdzie masz potrzebę zastosowania inteligentnego OCR, wnikliwej analizy dokumentów lub zdjęć.',
  },
]

export default function Benefits() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-16 relative pb-4"
        >
          Po naszym programie będziesz umiał zbudować
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-yellow"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="inline-block mb-4"
                >
                  <Icon className="text-red" size={48} />
                </motion.div>
                <h3 className="text-xl font-bold text-red mb-4">{benefit.title}</h3>
                <p className="text-black">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
