import { Link, NavLink } from "react-router";
import logo from "../../assets/logo.png"
import Cartwidget from "../Cartwidget/Cartwidget"
import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import "./navbar.css";

const Navbar = () => {
  const { user, loading, logout } = useContext(AuthContext)
  const [logoutError, setLogoutError] = useState('')

  const categories = [
    {
      id: 1,
      label: "Teclados",
      path: "teclados"
    },
    {
      id: 2,
      label: "Mouse",
      path: "mouse"
    },
    {
      id: 3,
      label: "Auriculares",
      path: "auriculares"
    }
  ];

  const handleLogout = async () => {
    setLogoutError('')

    try {
      await logout()
    } catch {
      setLogoutError('No se pudo cerrar la sesión. Intentá nuevamente.')
    }
  }
  return (
    <nav className="navbar">
      <Link to="" className="brand">
        <img src={logo} className="brand-img" alt="" />
      </Link>

      <ul className="categories">
        {
          categories.map((category) => (
            <NavLink to={`/category/${category.path}`} className="category" key={category.id} >{category.label}</NavLink>
          ))
        }
      </ul>

      {!loading && (
        <div className="categories navbar-auth">
          {user ? (
            <>
              <span>{user.email}</span>
              <button className="category" type="button" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="category">Iniciar sesión</NavLink>
              <NavLink to="/register" className="category">Registrate</NavLink>
            </>
          )}

          {logoutError && <p role="alert">{logoutError}</p>}
        </div>
      )}

      <Cartwidget />
    </nav>
  )
}

export default Navbar