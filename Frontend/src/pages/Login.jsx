import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import logo from '../assets/logo.svg'
import styles from './Login.module.css'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  useEffect(() => {
  if (isAuthenticated) {
    navigate("/dashboard", { replace: true });
  }
}, [isAuthenticated, navigate]);

  if (isAuthenticated) {
    navigate('/dashboard', { replace: true })
    return null
  }

  const validate = () => {
    const errs = {}

    if (!username.trim()) {
      errs.username = 'Username is required'
    }

    if (!password) {
      errs.password = 'Password is required'
    }

    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const errs = validate()

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setLoading(true)

    await new Promise((r) => setTimeout(r, 700))

    login(username.trim())

    navigate('/dashboard', { replace: true })
  }

  return (
    <div className={styles.page}>
      <div className={styles.bgOrbs}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
      </div>

      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.logoWrap}>
            <img src={logo} alt="logo" className={styles.logo} />
          </div>

          <h1 className={styles.title}>Price Tracker</h1>

          <p className={styles.subtitle}>
            Track, Analyze and Visualize Product Prices
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className={styles.form}
          noValidate
        >
          <div className={styles.field}>
            <label
              className={styles.label}
              htmlFor="username"
            >
              Username
            </label>

            <div className={styles.inputWrap}>
              <svg
                className={styles.inputIcon}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a 4 4 0 0 0-4-4H8a 4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>

              <input
                id="username"
                className={`${styles.input} ${
                  errors.username ? styles.inputError : ''
                }`}
                type="text"
                placeholder="Enter your username"
                value={username}
                autoComplete="username"
                autoFocus
                onChange={(e) => {
                  setUsername(e.target.value)
                  setErrors((p) => ({
                    ...p,
                    username: ''
                  }))
                }}
              />
            </div>

            {errors.username && (
              <span className={styles.errorMsg}>
                {errors.username}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label
              className={styles.label}
              htmlFor="password"
            >
              Password
            </label>

            <div className={styles.inputWrap}>
              <svg
                className={styles.inputIcon}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect
                  x="3"
                  y="11"
                  width="18"
                  height="11"
                  rx="2"
                  ry="2"
                />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>

              <input
                id="password"
                className={`${styles.input} ${
                  errors.password ? styles.inputError : ''
                }`}
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                autoComplete="current-password"
                onChange={(e) => {
                  setPassword(e.target.value)
                  setErrors((p) => ({
                    ...p,
                    password: ''
                  }))
                }}
              />

              <button
                type="button"
                className={styles.togglePass}
                onClick={() => setShowPass((p) => !p)}
                aria-label={
                  showPass
                    ? 'Hide password'
                    : 'Show password'
                }
              >
                {showPass ? (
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
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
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
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            {errors.password && (
              <span className={styles.errorMsg}>
                {errors.password}
              </span>
            )}
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className={styles.spinner} />
                Signing in…
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className={styles.hint}>
          Use any username and password to sign in.
        </p>
      </div>
    </div>
  )
}