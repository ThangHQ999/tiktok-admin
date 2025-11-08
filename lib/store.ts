import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface AdminUser {
  id: number
  name: string
  username: string
  email: string
  avatar: string
  [key: string]: any
}

interface AuthStore {
  admin: AdminUser | null
  token: string | null
  setAdmin: (admin: AdminUser) => void
  setToken: (token: string) => void
  logout: () => void
  isAuthenticated: () => boolean
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      admin: null,
      token: null,
      setAdmin: (admin: AdminUser) => set({ admin }),
      setToken: (token: string) => set({ token }),
      logout: () => set({ admin: null, token: null }),
      isAuthenticated: () => {
        const { admin, token } = get()
        return !!admin && !!token
      },
    }),
    {
      name: "admin-auth-storage",
      storage: typeof window !== "undefined" ? localStorage : undefined,
    },
  ),
)
