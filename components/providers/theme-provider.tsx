"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { themeManager } from "@/lib/theme"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Apply theme on mount
    const theme = themeManager.getTheme()
    themeManager.setTheme(theme)
    setMounted(true)
  }, [])

  if (!mounted) {
    return <>{children}</>
  }

  return <>{children}</>
}
