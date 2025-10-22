'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, Monitor, Video } from 'lucide-react'

const organizationItems = [
  {
    icon: Calendar,
    title: 'Daty spotkań',
    description:
      'Program rozłożony jest na 3 spotkania - 6, 13 i 20 listopada (każde spotkanie trwa 5 godzin zegarowych i odbywa się w czwartki). Zapraszamy także na 1-godzinną sesję zerową 3 listopada (piątek).',
  },
  {
    icon: Clock,
    title: 'Godziny szkolenia',
    description:
      'Szkolenia odbywać się będą w czwartki, między 09:00-13:00. Po tej części dla chętnych będzie godzinna grupowa sesja Q&A (kończąca się o 14:00). Sesja zerowa 3.11 odbędzie się między 14:00 a 15:00.',
  },
  {
    icon: Monitor,
    title: 'Platforma',
    description:
      'Wszystkie spotkania szkoleniowe odbywają się na żywo na platformie MS Teams. Będą one nagrywane, a nagrania będą dostępne przez rok na dedykowanej platformie edukacyjnej.',
  },
  {
    icon: Video,
    title: 'Dodatki',
    description:
      'Przed każdym czwartkowym spotkaniem udostępnimy w poprzedzający je poniedziałek nagranie wprowadzające (łącznie będzie to około 6 godzin materiału podzielone na trzy części).',
  },
]

export default function Organization() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-6 relative pb-4"
        >
          Aspekty organizacyjne programu szkoleniowego
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-lg mb-12"
        >
          Poniżej przedstawiamy najważniejsze aspekty organizacyjne szkolenia
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {organizationItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-yellow"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex justify-center items-center w-16 h-16 bg-yellow rounded-full mb-4"
                >
                  <Icon className="text-black" size={32} />
                </motion.div>
                <h3 className="text-xl font-bold text-red mb-3">{item.title}</h3>
                <p className="text-black">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
