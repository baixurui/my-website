import { useState, useRef, useEffect } from 'react'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { useTheme } from '../../hooks/useTheme'

const navLinks = [
  { label: '首页', href: '#home' },
  { label: '项目', href: '#projects' },
  { label: '联系我', href: '#contact' },
]

export default function Navbar() {
  const scrollY = useScrollPosition()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const isScrolled = scrollY > 50
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    if (menuOpen) {
      firstLinkRef.current?.focus()
    }
  }, [menuOpen])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 nav-blur ${
        isScrolled
          ? 'bg-white/70 backdrop-blur-md dark:bg-gray-950/70'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo / Name */}
        <a
          href="#home"
          className="text-lg font-bold tracking-tight text-gray-900 dark:text-white"
        >
          白白白
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop theme toggle */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'}
            className="rounded-lg p-2 text-lg transition-colors hover:bg-gray-200 dark:hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-cyan-400"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="flex md:hidden items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'}
            className="rounded-lg p-2 text-lg transition-colors hover:bg-gray-200 dark:hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-cyan-400"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
            className="rounded-lg p-2 text-xl transition-colors hover:bg-gray-200 dark:hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-cyan-400"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <ul
          id="mobile-menu"
          className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white/90 backdrop-blur-md dark:bg-gray-950/90 px-4 py-3 space-y-2"
        >
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                ref={i === 0 ? firstLinkRef : undefined}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
