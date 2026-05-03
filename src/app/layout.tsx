import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Автоизпит — Практически тест',
  description: 'Безплатен практически тест за шофьорска книжка',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg" className="bg-black">
      <body className={`${inter.className} bg-bg text-text-primary antialiased`}>
        {children}
      </body>
    </html>
  )
}
