import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { playLakeSound } from '../utils/lakeSound'
import type { Language } from '../data/translations'

type Theme = 'light' | 'dark'
type AppContextValue = { theme: Theme; language: Language; soundEnabled: boolean; setTheme: (value: Theme) => void; setLanguage: (value: Language) => void; setSoundEnabled: (value: boolean) => void; playClickSound: () => void }
const AppContext = createContext<AppContextValue | null>(null)

function storedBoolean(key: string, fallback: boolean): boolean {
  try {
    const value = localStorage.getItem(key)
    if (value === 'true') return true
    if (value === 'false') return false
    return fallback
  } catch { return fallback }
}

export function AppProvider({ children }: { children: ReactNode }) {
  // Preferences initialize from storage and remain in sync with the document theme.
  const [theme, setTheme] = useState<Theme>(() => { try { return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' } })
  const [language, setLanguage] = useState<Language>(() => { try { return localStorage.getItem('language') === 'ka' ? 'ka' : 'en' } catch { return 'en' } })
  const [soundEnabled, setSoundEnabled] = useState(() => storedBoolean('soundEnabled', false))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.lang = language
    try { localStorage.setItem('theme', theme); localStorage.setItem('language', language); localStorage.setItem('soundEnabled', String(soundEnabled)) } catch { /* Storage may be unavailable in private browsing. */ }
  }, [theme, language, soundEnabled])

  // Keep sound opt-in: controls call this helper, which checks the saved preference.
  const playClickSound = useCallback(() => {
    if (soundEnabled) playLakeSound()
  }, [soundEnabled])
  const value = useMemo(() => ({ theme, language, soundEnabled, setTheme, setLanguage, setSoundEnabled, playClickSound }), [theme, language, soundEnabled, playClickSound])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('useAppContext must be used inside AppProvider')
  return value
}
