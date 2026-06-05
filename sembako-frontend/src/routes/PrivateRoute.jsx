import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * PrivateRoute
 * @param {string} allowedRole - 'admin' | 'kasir' | undefined (semua role yang login)
 */
export default function PrivateRoute({ children, allowedRole }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && user.role !== allowedRole) {
    // Kasir coba akses halaman admin → redirect ke halaman kasir
    if (user.role === 'kasir') return <Navigate to="/kasir" replace />
    // Admin coba akses halaman kasir → redirect ke dashboard
    if (user.role === 'admin') return <Navigate to="/dashboard" replace />
  }

  return children
}
