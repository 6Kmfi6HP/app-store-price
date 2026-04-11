import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'colorMode'

function getResolvedTheme(mode) {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return mode
}

export function useTheme() {
  const [mode, setMode] = useState(() => localStorage.getItem(STORAGE_KEY) || 'system')

  useEffect(() => {
    const apply = () => {
      document.documentElement.classList.toggle('dark', getResolvedTheme(mode) === 'dark')
    }

    apply()

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (mode === 'system') apply()
    }

    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [mode])

  const value = useMemo(() => ({
    mode,
    resolvedMode: typeof window === 'undefined' ? mode : getResolvedTheme(mode),
    setMode: (nextMode) => {
      localStorage.setItem(STORAGE_KEY, nextMode)
      setMode(nextMode)
    },
  }), [mode])

  return value
}
