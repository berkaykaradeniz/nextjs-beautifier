import '../styles/globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { CssBaseline } from '@mui/material'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Code Beautifier - Next.js',
  description: 'JavaScript, JSON, HTML, CSS, SCSS kod düzenleyici',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <CssBaseline />
        {children}
      </body>
    </html>
  )
}
