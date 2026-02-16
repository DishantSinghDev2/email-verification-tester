import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Email Verification Tester for Developers',
  description: 'Simulate and test email verification flows instantly.'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
