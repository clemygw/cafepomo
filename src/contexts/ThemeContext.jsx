import { createContext, useContext, useState, useEffect } from 'react'

/**
 * @typedef {Object} ThemeColors
 * @property {string} primary - Main accent color (buttons, highlights)
 * @property {string} secondary - Secondary color (dim text, borders)
 * @property {string} text - Main text color
 * @property {string} bg - Background color
 */

/**
 * Theme Context
 * Provides theme colors and theme switching throughout the app
 */
const ThemeContext = createContext(null)

const themes = {
  monochrome: {
    id: 'monochrome',
    name: 'monochrome',
    colors: ['#e2b714', '#646669', '#d1d0c5'],
    bg: '#1a1a1a',
  },
  nord: {
    id: 'nord',
    name: 'nord',
    colors: ['#88c0d0', '#81a1c1', '#5e81ac'],
    bg: '#2e3440',
  },
  monokai: {
    id: 'monokai',
    name: 'monokai',
    colors: ['#66d9ef', '#a6e22e', '#f92672'],
    bg: '#272822',
  },
  white: {
    id: 'white',
    name: 'white on black',
    colors: ['#ffffff', '#cccccc', '#999999'],
    bg: '#000000',
  },
  dracula: {
    id: 'dracula',
    name: 'dracula',
    colors: ['#bd93f9', '#ff79c6', '#50fa7b'],
    bg: '#282a36',
  },
  gruvbox: {
    id: 'gruvbox',
    name: 'gruvbox',
    colors: ['#fe8019', '#fabd2f', '#b8bb26'],
    bg: '#282828',
  },
}

export function ThemeProvider({ children }) {
  const [currentThemeId, setCurrentThemeId] = useState('monochrome')

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('pomotype_theme')
    if (savedTheme && themes[savedTheme]) {
      setCurrentThemeId(savedTheme)
    }
  }, [])

  const setTheme = (themeId) => {
    if (themes[themeId]) {
      setCurrentThemeId(themeId)
      localStorage.setItem('pomotype_theme', themeId)
    }
  }

  const currentTheme = themes[currentThemeId]

  const themeColors = {
    primary: currentTheme.colors[0],
    secondary: currentTheme.colors[1],
    text: currentTheme.colors[2],
    bg: currentTheme.bg,
    bgDark: '#141414', // Slightly darker variant for cards/sections
    textDim: '#3a3a3a', // Very dim text (for faded logo)
  }

  // Set CSS custom properties on document root for use in CSS files
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--theme-primary', themeColors.primary)
    root.style.setProperty('--theme-secondary', themeColors.secondary)
    root.style.setProperty('--theme-text', themeColors.text)
    root.style.setProperty('--theme-bg', themeColors.bg)
  }, [themeColors])

  const value = {
    currentThemeId,
    currentTheme,
    themeColors,
    setTheme,
    themes,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export default ThemeContext
