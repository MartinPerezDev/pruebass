import { useContext } from 'react'
import { Navigate } from 'react-router'
import { AuthContext } from '../../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext)

  if (loading) {
    return <p>Comprobando sesión...</p>
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: '/checkout' }} />
  }

  return children
}

export default ProtectedRoute