import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'INNOVGENIUS - Student Onboarding Portal',
  description: 'AI-powered Student Onboarding Agent for Engineering Colleges',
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
