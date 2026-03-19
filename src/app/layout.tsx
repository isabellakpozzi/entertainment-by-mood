import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Moodflix — Entertainment by Mood',
  description: 'AI-powered movie, book, and TV series recommendations tailored to your mood',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
