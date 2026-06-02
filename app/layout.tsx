import type { Metadata } from 'next'
import { Sarabun } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

const sarabun = Sarabun({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'วิศวะจุฬา รุ่น 2521',
  description: 'เว็บไซต์ศิษย์เก่าคณะวิศวกรรมศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย รุ่นปี 2521',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body className={`${sarabun.className} bg-gray-50 min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1 max-w-5xl mx-auto px-4 py-8 w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}