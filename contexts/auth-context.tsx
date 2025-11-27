import { createContext, type ReactNode } from "react"

interface AuthContextType {
  user: any
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ user, children }: { user: any; children: ReactNode }) {
  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
}
