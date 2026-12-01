import { useContext, useState } from 'react'
import { useNavigate, Link, useLocation } from 'react-router'
import { AuthContext } from '../../context/AuthContext'
import './login.css'

const Login = () => {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const { state } = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login(email.trim(), password)
      navigate(state?.from || '/', { replace: true })
    } catch {
      setError('No se pudo iniciar sesión. Revisá tus datos e intentá nuevamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1>Iniciar sesión</h1>

      <label htmlFor="email">Correo electrónico</label>
      <input
        id="email"
        type="email"
        autoComplete="username"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <label htmlFor="password">Contraseña</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
      />

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Ingresando...' : 'Ingresar'}
      </button>
      <p>¿Todavía no tenés cuenta? <Link to="/register" state={state}>Registrate</Link></p>
    </form>
  )
}

export default Login
