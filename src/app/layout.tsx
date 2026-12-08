import type { Metadata } from 'next'
import { Inter, Libre_Baskerville, Courier_Prime } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const baskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-baskerville',
  display: 'swap',
})

const courierPrime = Courier_Prime({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-courier',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Seasons — School spirit, season after season.',
  description: 'American sportswear through the lens of school spirit.',
  keywords: 'school spirit wear, custom uniforms, varsity jackets, high school apparel, collegiate',
  openGraph: {
    title: 'Seasons — School spirit, season after season.',
    description: 'American sportswear through the lens of school spirit.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${baskerville.variable} ${courierPrime.variable}`}>
      <body style={{ margin: 0, background: '#fff', color: '#1A1008', fontFamily: "'Libre Baskerville', Georgia, serif" }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
