import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { playLakeSound } from '../utils/lakeSound'
import type { Language } from '../data/translations'

type AppContextValue = { language: Language; soundEnabled: boolean; setLanguage: (value: Language) => void; setSoundEnabled: (value: boolean) => void; playClickSound: () => void }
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
  // Language and opt-in sound remain preferences; the woodland dark palette is fixed.
  const [language, setLanguage] = useState<Language>(() => { try { return localStorage.getItem('language') === 'ka' ? 'ka' : 'en' } catch { return 'en' } })
  const [soundEnabled, setSoundEnabled] = useState(() => storedBoolean('soundEnabled', false))

  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('language', language); localStorage.setItem('soundEnabled', String(soundEnabled)) } catch { /* Storage may be unavailable in private browsing. */ }
  }, [language, soundEnabled])

  // Keep sound opt-in: controls call this helper, which checks the saved preference.
  const playClickSound = useCallback(() => {
    if (soundEnabled) playLakeSound()
  }, [soundEnabled])
  const value = useMemo(() => ({ language, soundEnabled, setLanguage, setSoundEnabled, playClickSound }), [language, soundEnabled, playClickSound])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('useAppContext must be used inside AppProvider')
  return value
}
