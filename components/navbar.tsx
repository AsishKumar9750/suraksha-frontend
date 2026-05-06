'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/60 backdrop-blur-xl border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:from-cyan-300 group-hover:to-blue-400 transition-all">
            SURAKSHA
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/#features"
            className={`text-sm font-medium transition-colors ${
              pathname === '/' ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-400'
            }`}
          >
            Features
          </Link>
          <Link
            href="/#products"
            className={`text-sm font-medium transition-colors ${
              pathname === '/' ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-400'
            }`}
          >
            Products
          </Link>
          <Link
            href="/analyzer"
            className={`text-sm font-medium transition-colors ${
              pathname === '/analyzer' ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-400'
            }`}
          >
            Analyzer
          </Link>
          <a href="#contact" className="text-sm font-medium text-gray-400 hover:text-cyan-400 transition-colors">
            Contact
          </a>
          <Link href="/analyzer">
            <button className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg">
              Get Started
            </button>
          </Link>
        </div>

        <div className="md:hidden">
          <button className="p-2 rounded-lg bg-slate-900/50 border border-cyan-500/30 hover:border-cyan-500 transition-colors">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
