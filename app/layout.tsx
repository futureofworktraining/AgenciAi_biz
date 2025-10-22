import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI w Automatyzacji Procesów - Program Szkoleniowy',
  description: 'Program szkoleniowy: AI w automatyzacji procesów w średnich i dużych firmach. LLM i Agenci AI w praktyce. Startujemy 6 listopada 2024.',
  keywords: ['AI', 'automatyzacja', 'szkolenie', 'LLM', 'agenci AI', 'Copilot Studio', 'Power Automate', 'UiPath'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  )
}
