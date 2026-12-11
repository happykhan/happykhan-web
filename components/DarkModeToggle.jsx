'use client'

import { useEffect, useState } from 'react'

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(null)

  useEffect(() => {
    const root = document.documentElement
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')

    function syncPreference() {
      let preference
      try {
        preference = localStorage.getItem('theme')
      } catch {}
      const dark = preference === 'dark' || (preference !== 'light' && systemTheme.matches)
      root.classList.toggle('dark', dark)
      setIsDark(dark)
    }

    function syncStorage(event) {
      if (event.key === 'theme' || event.key === null) syncPreference()
    }

    syncPreference()
    systemTheme.addEventListener('change', syncPreference)
    window.addEventListener('storage', syncStorage)
    return () => {
      systemTheme.removeEventListener('change', syncPreference)
      window.removeEventListener('storage', syncStorage)
    }
  }, [])

  function toggleDarkMode() {
    const dark = document.documentElement.classList.toggle('dark')
    setIsDark(dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {}
  }

  return (
    <button
      onClick={toggleDarkMode}
      disabled={isDark === null}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        background: 'transparent',
        border: '1px solid currentColor',
        borderRadius: '6px',
        padding: '0.5rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '44px',
        height: '44px',
        transition: 'transform 0.2s ease, border-color 0.3s ease',
        color: 'inherit',
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      {isDark ? (
        // Sun icon for light mode
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      ) : (
        // Moon icon for dark mode
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      )}
    </button>
  )
}
