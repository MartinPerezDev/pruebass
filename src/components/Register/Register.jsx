import { useContext, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router'
import { AuthContext } from '../../context/AuthContext'
import './register.css'

const Register = () => {
  const { register } = useContext(AuthContext)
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
      await register(email.trim(), password)
      navigate(state?.from || '/', { replace: true })
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Ese correo ya tiene una cuenta. Probá iniciar sesión.')
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña es demasiado débil. Probá una más larga.')
      } else {
        setError('No se pudo crear la cuenta. Intentá nuevamente.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="register-form" onSubmit={handleSubmit}>
      <h1>Crear cuenta</h1>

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
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        minLength={6}
        required
      />

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
      </button>

      <p>¿Ya tenés cuenta? <Link to="/login" state={state}>Iniciá sesión</Link></p>
    </form>
  )
}

export default Register
