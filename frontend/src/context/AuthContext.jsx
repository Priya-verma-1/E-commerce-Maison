import { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user || data))
      setUser(data.user || data)
      toast.success('Welcome back!')
      return { success: true }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed'
      toast.error(msg)
      return { success: false, message: msg }
    } finally {
      setLoading(false)
    }
  }

  const register = async (name, email, password) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', { name, email, password })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user || data))
      setUser(data.user || data)
      toast.success('Account created!')
      return { success: true }
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed'
      toast.error(msg)
      return { success: false, message: msg }
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await api.post('/auth/logout')
    } catch {}
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    toast.success('Logged out')
  }

  const updateProfile = async (updates) => {
    try {
      const { data } = await api.put('/auth/profile', updates)
      const updated = data.user || data
      localStorage.setItem('user', JSON.stringify(updated))
      setUser(updated)
      toast.success('Profile updated!')
      return { success: true }
    } catch (err) {
      const msg = err.response?.data?.message || 'Update failed'
      toast.error(msg)
      return { success: false, message: msg }
    }
  }

  const deleteAccount = async () => {
    try {
      await api.delete('/auth/delete')
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setUser(null)
      toast.success('Account deleted')
      return { success: true }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
      return { success: false }
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
