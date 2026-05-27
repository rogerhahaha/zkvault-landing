import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ZK-Vault Personal — Privacy-First USD Stablecoin Vault on Aleo',
  description: 'Your USD stablecoin safe with a built-in credit card. Daily small spends single-sig. Large transfers multisig. Recovery via guardians. Privacy by Aleo\'s ZK rollup.',
  generator: 'v0.app',
  keywords: ['Aleo', 'ZK', 'zero knowledge', 'stablecoin', 'vault', 'crypto', 'privacy', 'USDC', 'multisig'],
  openGraph: {
    title: 'ZK-Vault Personal — Privacy-First USD Stablecoin Vault',
    description: 'Your USD stablecoin safe with a built-in credit card. Privacy by Aleo\'s ZK rollup.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZK-Vault Personal — Privacy-First USD Stablecoin Vault',
    description: 'Your USD stablecoin safe with a built-in credit card. Privacy by Aleo\'s ZK rollup.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0F',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} bg-[#0A0A0F]`}>
      <body className="font-sans antialiased bg-[#0A0A0F] text-white">
        {children}
        <Toaster 
          theme="dark" 
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#13131A',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
            },
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
