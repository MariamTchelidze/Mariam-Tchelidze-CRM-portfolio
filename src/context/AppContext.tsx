import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { playLakeSound } from '../utils/lakeSound'

type AppContextValue = { soundEnabled: boolean; setSoundEnabled: (value: boolean) => void; playClickSound: () => void }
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
  // Language state and locale updates are removed; only opt-in sound remains configurable.
  const [soundEnabled, setSoundEnabled] = useState(() => storedBoolean('soundEnabled', false))

  useEffect(() => {
    try { localStorage.setItem('soundEnabled', String(soundEnabled)) } catch { /* Storage may be unavailable in private browsing. */ }
  }, [soundEnabled])

  // Keep sound opt-in: controls call this helper, which checks the saved preference.
  const playClickSound = useCallback(() => {
    if (soundEnabled) playLakeSound()
  }, [soundEnabled])
  const value = useMemo(() => ({ soundEnabled, setSoundEnabled, playClickSound }), [soundEnabled, playClickSound])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('useAppContext must be used inside AppProvider')
  return value
}
