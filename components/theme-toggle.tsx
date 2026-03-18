'use client'

import { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const html = document.documentElement
    const isDarkMode = html.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    if (html.classList.contains('dark')) {
      html.classList.remove('dark')
      setIsDark(false)
      localStorage.setItem('theme', 'light')
    } else {
      html.classList.add('dark')
      setIsDark(true)
      localStorage.setItem('theme', 'dark')
    }
  }

  if (!mounted) return null

  return (
    <button
      onClick={toggleTheme}
      className="group relative inline-flex h-10 w-20 items-center rounded-full border-2 border-border bg-secondary transition-colors duration-300"
      aria-label="Toggle theme"
    >
      {/* Background indicator */}
      <div className={`absolute inset-0.5 rounded-full transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-r from-slate-800 to-slate-900' 
          : 'bg-gradient-to-r from-amber-200 to-yellow-300'
      }`} />
      
      {/* Slider circle */}
      <div className={`relative h-8 w-8 transform rounded-full bg-white shadow-lg transition-transform duration-300 flex items-center justify-center ${
        isDark ? 'translate-x-0.5' : 'translate-x-10'
      }`}>
        {isDark ? (
          <Moon className="h-5 w-5 text-amber-900" />
        ) : (
          <Sun className="h-5 w-5 text-yellow-500" />
        )}
      </div>

      {/* Icon indicators */}
      <Moon className={`absolute left-2 h-4 w-4 transition-opacity duration-300 ${
        isDark ? 'opacity-100 text-yellow-300' : 'opacity-40 text-slate-600'
      }`} />
      <Sun className={`absolute right-2 h-4 w-4 transition-opacity duration-300 ${
        isDark ? 'opacity-40 text-slate-500' : 'opacity-100 text-yellow-400'
      }`} />
    </button>
  )
}
