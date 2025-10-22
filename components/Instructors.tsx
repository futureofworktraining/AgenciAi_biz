'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Building } from 'lucide-react'

const instructors = [
  {
    name: 'Krzysztof Karaszewski',
    title: 'Menadżer ds. Automatyzacji Procesów',
    company: 'Globalny bank',
  },
  {
    name: 'Andrzej Sobczak',
    title: 'Architekt ds hiperautomatyzacji',
    company: 'Inicjatywa Liderzy.AI oraz SGH',
  },
]

export default function Instructors() {
  return (
    <section id="organizatorzy" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-6 relative pb-4"
        >
          Prowadzący program szkoleniowy
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-lg mb-12"
        >
          Łączymy perspektywę i doświadczenia biznesowe oraz technologiczne!
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {instructors.map((instructor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-xl shadow-xl text-center"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="inline-flex justify-center items-center w-24 h-24 bg-yellow rounded-full mb-6"
              >
                <GraduationCap className="text-black" size={48} />
              </motion.div>

              <h3 className="text-2xl font-bold text-red mb-2">{instructor.name}</h3>
              <div className="font-semibold text-black mb-2">{instructor.title}</div>
              <div className="flex items-center justify-center gap-2 text-gray-600 mb-4">
                <Building size={20} />
                <span>{instructor.company}</span>
              </div>
              <p className="text-gray-700">Parę słów o mnie</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
