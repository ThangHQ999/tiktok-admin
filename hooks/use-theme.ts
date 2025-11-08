"use client"

import { useState, useEffect } from "react"
import { themeManager, type Theme } from "@/lib/theme"

export function useTheme() {
  const [theme, setThemeState] = useState<Theme | null>(null)

  useEffect(() => {
    const theme = themeManager.getTheme()
    setThemeState(theme)
    themeManager.setTheme(theme)
  }, [])

  const setTheme = (newTheme: Theme) => {
    themeManager.setTheme(newTheme)
    setThemeState(newTheme)
  }

  const toggleTheme = () => {
    const newTheme = themeManager.toggleTheme()
    setThemeState(newTheme)
  }

  return { theme, setTheme, toggleTheme }
}
