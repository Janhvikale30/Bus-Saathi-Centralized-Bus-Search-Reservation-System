import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { api } from './api.js'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // { name, role: 'CUSTOMER' | 'ADMIN' }
  const [ready, setReady] = useState(false)

  useEffect(() => {
    api.me().then(setUser).catch(() => setUser(null)).finally(() => setReady(true))
  }, [])

  const customerLogin = useCallback(async (email, password) => setUser(await api.customerLogin(email, password)), [])
  const adminLogin = useCallback(async (username, password) => setUser(await api.adminLogin(username, password)), [])
  const logout = useCallback(async () => { try { await api.logout() } catch { /* ignore */ } setUser(null) }, [])

  return <Ctx.Provider value={{ user, ready, customerLogin, adminLogin, logout }}>{children}</Ctx.Provider>
}
