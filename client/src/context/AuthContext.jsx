import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import api, { setCsrfToken } from '../services/api.js'
export const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true)
  const refreshUser = useCallback(async () => { try { const response = await api.get('/auth/me'); setCsrfToken(response.data.data.csrfToken); setUser(response.data.data.user); return response.data.data.user } catch (_) { setCsrfToken(''); setUser(null); return null } finally { setLoading(false) } }, [])
  useEffect(() => { refreshUser() }, [refreshUser])
  const value = useMemo(() => ({
    user, loading, refreshUser, setUser,
    login: async (payload) => { const response = await api.post('/auth/login', payload); setCsrfToken(response.data.data.csrfToken); setUser(response.data.data.user); return response.data.data.user },
    register: async (payload) => { const response = await api.post('/auth/register', payload); setCsrfToken(response.data.data.csrfToken); setUser(response.data.data.user); return response.data.data.user },
    logout: async () => { try { await api.post('/auth/logout') } finally { setCsrfToken(''); setUser(null) } }
  }), [user, loading, refreshUser])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
