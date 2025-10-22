'use client'

import { motion } from 'framer-motion'
import { Video, Archive, Building2, Code2, Clock, Layers } from 'lucide-react'

const features = [
  {
    icon: Video,
    title: 'Szkolenie na żywo',
    description:
      'Szkolenie będzie prowadzić na żywo dwóch prowadzących mających doświadczenie zarówno w dostarczaniu szkoleń jak i budowania automatyzacji procesów biznesowych wykorzystujących mechanizmy sztucznej inteligencji.',
  },
  {
    icon: Archive,
    title: 'Roczny dostęp do nagrań',
    description:
      'Uczestnicy szkolenia będą mieli roczny dostęp do nagrań ze wszystkich dni programu szkoleniowego oraz dodatkowych nagrań, które będą specjalnie przygotowane na szkolenie i będą stanowiły rodzaj "książki kucharskiej"',
  },
  {
    icon: Building2,
    title: 'Duże i średnie firmy',
    description:
      'Szkolenie będzie miało formę prezentacji jak krok-po-kroku zaprojektować, zbudować i zaimplementować rozwiązania z zakresu inteligentnej automatyzacji w środowisku biznesowym średnich i dużych organizacji',
  },
  {
    icon: Code2,
    title: 'Low-Code',
    description:
      'Szkolenie jest przeznaczone dla osób głównie pracujących w środowisku low-code lub citizen development. Aby wziąć udział w szkoleniu wystarczy znajomość postaw programowania lub doświadczenie z pracą w narzędziach RPA / LowCode / NoCode',
  },
  {
    icon: Clock,
    title: 'Łącznie 22 godziny zajęć',
    description:
      'Nasz program szkoleniowy będzie zawierać 12 godzin na żywo plus 3 godziny wspólnych konsultacji (po 1 godzinie po każdym spotkaniu). To w sumie 15 godzin zegarowych. Dodatkowo przewidzieliśmy spotkanie zerowe (1 godzina) i około 6 godzin DODATKOWYCH nagrań wideo',
  },
  {
    icon: Layers,
    title: 'Framework AGENTS',
    description:
      'Nasz program szkoleniowy i budowane inteligentne automatyzacje będą bazowały na frameworku AGENTS. To podejście do wdrażania i skalowania inteligentnej automatyzacji procesów w średnich i dużych firmach.',
  },
]

export default function Features() {
  return (
    <section className="py-20 bg-gradient-to-br from-yellow/10 via-yellow/20 to-yellow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-6 relative pb-4"
        >
          Wyróżniki naszego programu szkoleniowego
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-lg mb-12"
        >
          6 powodów, dla których warto dołączyć do naszego kompleksowego programu szkoleniowego
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: '#FFC107',
                  transition: { duration: 0.2 },
                }}
                className="bg-gray-50 p-8 rounded-xl text-center transition-all"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex justify-center items-center w-16 h-16 bg-yellow rounded-full mb-4"
                >
                  <Icon className="text-black" size={32} />
                </motion.div>
                <h3 className="text-xl font-bold text-red mb-3">{feature.title}</h3>
                <p className="text-black">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
