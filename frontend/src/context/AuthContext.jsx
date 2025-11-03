import React, { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../utils/api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
      api.setToken(token)
      api.get('/api/auth/me').then(res => setUser(res)).catch(() => {})
    } else {
      localStorage.removeItem('token')
      api.setToken(null)
      setUser(null)
    }
  }, [token])

  const login = async (email, password) => {
    setLoading(true)
    try {
      const res = await api.post('/api/auth/login', { email, password })
      setToken(res.token)
      setUser(res.user)
      return { ok: true }
    } catch (e) {
      return { ok: false, message: e?.message || 'Login failed' }
    } finally { setLoading(false) }
  }

  const register = async (data) => {
    setLoading(true)
    try {
      const res = await api.post('/api/auth/register', data)
      setToken(res.token)
      setUser(res.user)
      return { ok: true }
    } catch (e) {
      return { ok: false, message: e?.message || 'Registration failed' }
    } finally { setLoading(false) }
  }

  const logout = () => {
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)


