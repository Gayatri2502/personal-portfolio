import { Moon, Sun } from 'lucide-react'
import type { Theme } from './useTheme'

export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      className="theme-toggle glass"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={onToggle}
    >
      <span className="theme-toggle-thumb" aria-hidden="true">
        {isDark ? <Moon size={13} strokeWidth={2} /> : <Sun size={13} strokeWidth={2} />}
      </span>
      <Sun className="theme-toggle-icon is-sun" size={12} aria-hidden="true" />
      <Moon className="theme-toggle-icon is-moon" size={12} aria-hidden="true" />
    </button>
  )
}
