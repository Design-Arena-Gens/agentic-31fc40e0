'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, BookOpen } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary-600">
            <BookOpen size={32} />
            <span>WebDev Academy</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition">
              Home
            </Link>
            <Link href="/courses" className="text-gray-700 hover:text-primary-600 transition">
              Courses
            </Link>
            <Link href="#" className="text-gray-700 hover:text-primary-600 transition">
              About
            </Link>
            <Link href="#" className="text-gray-700 hover:text-primary-600 transition">
              Contact
            </Link>
            <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
              Sign In
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/" className="block text-gray-700 hover:text-primary-600">
              Home
            </Link>
            <Link href="/courses" className="block text-gray-700 hover:text-primary-600">
              Courses
            </Link>
            <Link href="#" className="block text-gray-700 hover:text-primary-600">
              About
            </Link>
            <Link href="#" className="block text-gray-700 hover:text-primary-600">
              Contact
            </Link>
            <button className="w-full bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700">
              Sign In
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
