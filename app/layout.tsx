import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import { CartProvider } from '@/lib/cart-context'

import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SweetCraft Studio - L\'art de la patisserie',
  description: 'Decouvrez nos patisseries artisanales, gateaux, macarons, croissants et bien plus. Commandez en ligne vos douceurs preferees.',
  icons: {
    icon: '/icone.png',
    apple: '/icone.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#42122A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body className="font-sans antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  )
}