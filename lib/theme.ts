export type Theme = "light" | "dark"

export const themeManager = {
  getTheme: (): Theme => {
    if (typeof window === "undefined") return "light"
    const saved = localStorage.getItem("theme") as Theme | null
    if (saved) return saved
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  },

  setTheme: (theme: Theme) => {
    if (typeof document === "undefined") return
    localStorage.setItem("theme", theme)
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  },

  toggleTheme: (): Theme => {
    const current = themeManager.getTheme()
    const newTheme = current === "light" ? "dark" : "light"
    themeManager.setTheme(newTheme)
    return newTheme
  },
}
