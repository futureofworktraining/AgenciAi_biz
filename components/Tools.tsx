'use client'

import { motion } from 'framer-motion'
import { Sparkles, Zap, Bot, Cpu } from 'lucide-react'

const tools = [
  {
    icon: Bot,
    name: 'Copilot Studio',
    description: 'Pokażemy jak wykorzystać Microsoft Copilot Studio do budowy zaawansowanych agentów AI.',
  },
  {
    icon: Zap,
    name: 'Power Automate',
    description: 'Narzędzie do automatyzacji procesów biznesowych i przepływów pracy.',
  },
  {
    icon: Sparkles,
    name: 'Modele LLM',
    description: 'Wykorzystanie różnych modeli językowych w praktycznych zastosowaniach.',
  },
  {
    icon: Cpu,
    name: 'UiPath',
    description: 'Platforma do robotyzacji procesów biznesowych (RPA).',
  },
]

export default function Tools() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-6 relative pb-4"
        >
          Wykorzystywane narzędzia i modele LLM
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-lg mb-4"
        >
          Podczas szkolenia będziemy prezentować wykorzystanie szeregu narzędzi i modeli LLM
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-red italic mb-12"
        >
          Uwaga: wszystkie narzędzia pracują w ekosystemie MS Windows
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool, index) => {
            const Icon = tool.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center border-t-4 border-yellow"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex justify-center items-center w-20 h-20 bg-yellow/20 rounded-full mb-4"
                >
                  <Icon className="text-red" size={40} />
                </motion.div>
                <h3 className="text-xl font-bold text-red mb-3">{tool.name}</h3>
                <p className="text-black">{tool.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
