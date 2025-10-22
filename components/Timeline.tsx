'use client'

import { motion } from 'framer-motion'
import { Calendar, Users, Video } from 'lucide-react'

const timelineItems = [
  {
    day: 'Dzień 0',
    date: '3 listopada, 14:00-15:00',
    title: 'Spotkanie organizacyjne - dla chętnych',
    topics: [
      'Przegląd zagadnień technicznych Power Automate',
      'Przegląd zagadnień technicznych Copilot Studio',
      'Przegląd zagadnień technicznych UiPath',
      'Wymagania systemowe i procedura instalacji',
    ],
    practical: [
      'Konfiguracja środowiska uruchomieniowego',
      'Sesja Q&A dla uczestników',
    ],
    note: 'Spotkanie będzie nagrywane i rozesłane do uczestników przed startem szkolenia',
  },
  {
    day: 'Dzień 1',
    date: '6 listopada, 9:00-14:00',
  },
  {
    day: 'Dzień 2',
    date: '13 listopada, 9:00-14:00',
  },
  {
    day: 'Dzień 3',
    date: '20 listopada, 9:00-14:00',
  },
]

export default function Timeline() {
  return (
    <section id="program" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-6 relative pb-4"
        >
          Szczegółowy program szkolenia
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-yellow p-6 rounded-xl text-center font-semibold text-lg mb-12"
        >
          3 dni intensywnego szkolenia z AI w automatyzacji procesów biznesowych<br />
          poprzedzone blokiem organizacyjnym
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {timelineItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-yellow"
            >
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="text-yellow" size={32} />
                <h3 className="text-3xl font-bold text-red">{item.day}</h3>
              </div>
              <div className="text-lg font-semibold text-black mb-4">{item.date}</div>

              {item.title && (
                <>
                  <h4 className="text-xl font-bold text-black mb-4">{item.title}</h4>

                  {item.topics && (
                    <>
                      <h5 className="font-bold text-black mb-2 flex items-center gap-2">
                        <Users size={20} className="text-red" />
                        Główne tematy:
                      </h5>
                      <ul className="list-disc ml-8 mb-4 space-y-1">
                        {item.topics.map((topic, i) => (
                          <li key={i}>{topic}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {item.practical && (
                    <>
                      <h5 className="font-bold text-black mb-2 flex items-center gap-2">
                        <Video size={20} className="text-red" />
                        Praktyczne elementy:
                      </h5>
                      <ul className="list-disc ml-8 mb-4 space-y-1">
                        {item.practical.map((prac, i) => (
                          <li key={i}>{prac}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {item.note && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      className="mt-4 italic text-red font-medium"
                    >
                      {item.note}
                    </motion.p>
                  )}
                </>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#kontakt"
            className="inline-block bg-red text-white px-12 py-4 text-xl font-bold rounded-full transition-all hover:bg-red-dark"
          >
            Dołącz do naszego programu szkoleniowego
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
