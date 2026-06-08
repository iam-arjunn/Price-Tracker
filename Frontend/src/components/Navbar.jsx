import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import logo from '../assets/logo.svg'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : 'U'

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/dashboard" className={styles.brand}>
          <img
            src={logo}
            alt="Price Tracker logo"
            className={styles.logo}
          />
          <span className={styles.brandName}>
            Price Tracker
          </span>
        </Link>

        <div className={styles.right}>
          <div className={styles.userPill}>
            <div className={styles.avatar}>
              {initials}
            </div>

            <span className={styles.username}>
              {user?.username}
            </span>
          </div>

          <button
            className={styles.logoutBtn}
            onClick={handleLogout}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>

            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}