'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/',           label: 'หน้าหลัก'  },
  { href: '/members',    label: 'สมาชิก'    },
  { href: '/events',     label: 'กิจกรรม'   },
  { href: '/donations',  label: 'บริจาค'    },
  { href: '/gallery',    label: 'ภาพกิจกรรม'},
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
            วศ
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900 leading-tight">
              วิศวะจุฬา 21
            </div>
            <div className="text-xs text-gray-500">
              ศิษย์เก่า รุ่น 2521
            </div>
          </div>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                pathname === link.href
                  ? 'text-gray-900 font-medium'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Login Button */}
        <Link
          href="/login"
          className="text-sm px-4 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
        >
          เข้าสู่ระบบ
        </Link>

      </div>
    </nav>
  )
}