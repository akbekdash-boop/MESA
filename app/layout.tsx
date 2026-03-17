import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'حكايتي — قصص الليلة',
  description: 'قصص نوم عربية مصوّرة للأطفال — Illustrated Arabic bedtime stories for children',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400;1,700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-night-deep text-text-primary font-amiri min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
