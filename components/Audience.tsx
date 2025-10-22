'use client'

import { motion } from 'framer-motion'
import { Users, UserCog, TrendingUp, Lightbulb } from 'lucide-react'

const audiences = [
  {
    icon: Users,
    title: 'Pracowników zespołów automatyzacji / robotyzacji',
    description:
      'Jeżeli pracujesz jako analityk / architekt / deweloper ds. automatyzacji / robotyzacji to nasz program jest dla Ciebie',
  },
  {
    icon: UserCog,
    title: 'Menadżerów automatyzacji / robotyzacji',
    description: 'Jeżeli kierujesz zespołem automatyzacji / robotyzacji to nasz program jest dla Ciebie',
  },
  {
    icon: TrendingUp,
    title: 'Osoby odpowiedzialne za optymalizację procesów',
    description:
      'Jeżeli odpowiadasz za optymalizację oraz cyfrową transformację procesów to nasz program jest dla Ciebie',
  },
  {
    icon: Lightbulb,
    title: 'Citizen Developerów chcących poznać agentów AI',
    description:
      'Jeżeli tworzysz automatyzacje i aplikacje wykorzystując rozwiązania LowCode / NoCode to nasz program jest dla Ciebie',
  },
]

export default function Audience() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-6 relative pb-4"
        >
          Odbiorcy programu szkoleniowego
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-lg mb-12"
        >
          Do udziału w naszym programie szczególnie zapraszamy:
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {audiences.map((audience, index) => {
            const Icon = audience.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-yellow p-8 rounded-xl text-center shadow-lg"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex justify-center items-center w-16 h-16 bg-white rounded-full mb-4"
                >
                  <Icon className="text-red" size={32} />
                </motion.div>
                <h3 className="text-xl font-bold text-black mb-3">{audience.title}</h3>
                <p className="text-black">{audience.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#kontakt"
            className="inline-block bg-red text-white px-12 py-4 text-xl font-bold rounded-full transition-all hover:bg-red-dark"
          >
            Dołącz do naszego programu
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
