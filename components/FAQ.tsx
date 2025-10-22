'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Jakie umiejętności muszę mieć, aby wziąć udział w szkoleniu?',
    answer:
      'Szkolenie jest przeznaczone dla osób z podstawową znajomością programowania lub doświadczeniem w narzędziach RPA/LowCode/NoCode.',
  },
  {
    question: 'Jakie programy muszę mieć, aby efektywnie korzystać ze szkolenia?',
    answer: 'Wszystkie niezbędne narzędzia zostaną omówione podczas sesji zerowej 3 listopada.',
  },
  {
    question: 'Czy udział w szkoleniu wymaga płatnych narzędzi?',
    answer:
      'Szczegóły dotyczące wymaganych narzędzi zostaną przedstawione podczas spotkania organizacyjnego.',
  },
  {
    question: 'W jakiej formule odbędzie się szkolenie?',
    answer: 'Szkolenie odbędzie się w formule online na żywo z możliwością zadawania pytań prowadzącym.',
  },
  {
    question: 'Na jakiej platformie będzie realizowane szkolenie?',
    answer: 'Wszystkie spotkania odbywają się na platformie MS Teams.',
  },
  {
    question: 'Ile czasu będzie trwał program szkoleniowy?',
    answer:
      'Program obejmuje łącznie 22 godziny: 15 godzin na żywo (12h szkolenia + 3h konsultacji), 1 godzina sesji zerowej i około 6 godzin dodatkowych nagrań wideo.',
  },
  {
    question: 'Czy będzie dostęp do nagrań / materiałów?',
    answer:
      'Tak! Uczestnicy otrzymają roczny dostęp do wszystkich nagrań oraz materiałów szkoleniowych na dedykowanej platformie edukacyjnej.',
  },
  {
    question: 'Czy będę mógł zadawać pytania prowadzącym szkolenie?',
    answer:
      'Tak! Po każdym spotkaniu zaplanowana jest godzinna sesja Q&A, podczas której można zadawać pytania prowadzącym.',
  },
  {
    question: 'Czy udział w szkoleniu jest odpłatny?',
    answer: 'Szczegóły dotyczące opłat prosimy wyjaśnić bezpośrednio z organizatorami.',
  },
  {
    question: 'Czy otrzymam fakturę VAT?',
    answer: 'Informacje o dokumentacji finansowej dostępne będą podczas procesu rejestracji.',
  },
  {
    question: 'Zapisałem się na szkolenie, ale nie mogę wziąć w nim udziału. Co zrobić?',
    answer: 'Skontaktuj się z organizatorami - dane kontaktowe znajdują się w sekcji Kontakt.',
  },
  {
    question:
      'Jeżeli wykupię udział w szkoleniu a nie wezmę w nim udziału, to czy mam dostęp do nagrań i materiałów?',
    answer: 'Tak! Dostęp do nagrań i materiałów jest niezależny od obecności na spotkaniach na żywo.',
  },
  {
    question: 'Czy będą kolejne edycje szkolenia?',
    answer:
      'Informacje o kolejnych edycjach będą dostępne na naszej stronie i w komunikacji z uczestnikami.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-6 relative pb-4"
        >
          FAQ programu szkoleniowego
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow"></div>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-lg mb-12"
        >
          Przedstawiamy odpowiedzi na najczęściej zadawane pytania, związane ze szkoleniem
        </motion.p>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl shadow-md border-l-4 border-yellow overflow-hidden"
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors"
                whileHover={{ backgroundColor: '#f9f9f9' }}
              >
                <h4 className="text-lg font-bold text-red pr-4">{faq.question}</h4>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-yellow flex-shrink-0" size={24} />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-black">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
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
            Dołącz do naszego programu
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
