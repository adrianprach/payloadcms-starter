'use client'

import React, { createContext, use, useCallback, useState } from 'react'

import type { Theme, ThemeContextType } from './types'

import { themeLocalStorageKey } from './shared'

const initialContext: ThemeContextType = {
  setTheme: () => null,
  theme: undefined,
}

const ThemeContext = createContext(initialContext)

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setThemeState] = useState<Theme | undefined>('light')
  const setTheme = useCallback((themeToSet: Theme | null) => {
    // if (themeToSet === null) {
    //   window.localStorage.removeItem(themeLocalStorageKey)
    //   const implicitPreference = getImplicitPreference()
    //   document.documentElement.setAttribute('data-theme', implicitPreference || '')
    //   if (implicitPreference) setThemeState(implicitPreference)
    // } else {
    //   setThemeState(themeToSet)
    // window.localStorage.setItem(themeLocalStorageKey, themeToSet)
    // document.documentElement.setAttribute('data-theme', themeToSet)
    // }
    window.localStorage.setItem(themeLocalStorageKey, 'light')
    document.documentElement.setAttribute('data-theme', 'light')
  }, [])
  return <ThemeContext value={{ setTheme, theme: 'light' }}>{children}</ThemeContext>
}

export const useTheme = (): ThemeContextType => use(ThemeContext)
