import { type FormEvent, useState } from 'react'
import { login, register } from './auth'

type LoginPageProps = {
  onNavigate: (path: string) => void
}

function LoginPage({ onNavigate }: LoginPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  function switchMode(nextMode: 'login' | 'register') {
    setMode(nextMode)
    setError(null)
    setSuccess(null)
  }

  async function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    setError(null)
    setIsSubmitting(true)

    try {
      await login({ identifier, password, rememberMe })
      onNavigate('/')
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : 'An unexpected error occurred while logging in.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function submitRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setError(null)
    setSuccess(null)
    setIsSubmitting(true)

    try {
      await register({ username, email, password })
      setIdentifier(username)
      setPassword('')
      setConfirmPassword('')
      setSuccess('Your account has been created. Log in with your new account.')
      setMode('login')
    } catch (registrationError) {
      setError(
        registrationError instanceof Error
          ? registrationError.message
          : 'An unexpected error occurred while creating your account.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="page-shell login-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="SimplyCMS home">
          <span className="brand-mark" aria-hidden="true">
            s
          </span>
          <span>simplycms</span>
        </a>
        <button className="header-link" onClick={() => onNavigate('/')} type="button">
          Back to gallery
        </button>
      </header>

      <section className="login-section" aria-labelledby="login-title">
        <div className="login-card">
          <p className="eyebrow">{mode === 'login' ? 'Welcome back' : 'Get started'}</p>
          <h1 id="login-title">{mode === 'login' ? 'Log in' : 'Create account'}</h1>
          <p className="login-description">
            {mode === 'login'
              ? 'Sign in to continue to your SimplyCMS account.'
              : 'Create an account to get started with SimplyCMS.'}
          </p>
          {success && (
            <p className="upload-feedback upload-success registration-success" role="status">
              {success}
            </p>
          )}
          {mode === 'login' ? (
            <form className="login-form" onSubmit={submitLogin}>
              <label className="form-field" htmlFor="login-identifier">
                <span>Email or username</span>
                <input
                  autoComplete="username"
                  disabled={isSubmitting}
                  id="login-identifier"
                  onChange={(event) => setIdentifier(event.currentTarget.value)}
                  required
                  value={identifier}
                />
              </label>
              <label className="form-field" htmlFor="login-password">
                <span>Password</span>
                <input
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  id="login-password"
                  onChange={(event) => setPassword(event.currentTarget.value)}
                  required
                  type="password"
                  value={password}
                />
              </label>
              <label className="remember-field">
                <input
                  checked={rememberMe}
                  disabled={isSubmitting}
                  onChange={(event) => setRememberMe(event.currentTarget.checked)}
                  type="checkbox"
                />
                <span>Remember me</span>
              </label>
              {error && (
                <p className="upload-feedback upload-error" role="alert">
                  {error}
                </p>
              )}
              <button className="submit-login" disabled={isSubmitting} type="submit">
                {isSubmitting ? 'Logging in…' : 'Log in'}
              </button>
            </form>
          ) : (
            <form className="login-form" onSubmit={submitRegistration}>
              <label className="form-field" htmlFor="register-username">
                <span>Username</span>
                <input
                  autoComplete="username"
                  disabled={isSubmitting}
                  id="register-username"
                  onChange={(event) => setUsername(event.currentTarget.value)}
                  required
                  value={username}
                />
              </label>
              <label className="form-field" htmlFor="register-email">
                <span>Email</span>
                <input
                  autoComplete="email"
                  disabled={isSubmitting}
                  id="register-email"
                  onChange={(event) => setEmail(event.currentTarget.value)}
                  required
                  type="email"
                  value={email}
                />
              </label>
              <label className="form-field" htmlFor="register-password">
                <span>Password</span>
                <input
                  autoComplete="new-password"
                  disabled={isSubmitting}
                  id="register-password"
                  onChange={(event) => setPassword(event.currentTarget.value)}
                  required
                  type="password"
                  value={password}
                />
              </label>
              <label className="form-field" htmlFor="register-confirm-password">
                <span>Confirm password</span>
                <input
                  autoComplete="new-password"
                  disabled={isSubmitting}
                  id="register-confirm-password"
                  onChange={(event) => setConfirmPassword(event.currentTarget.value)}
                  required
                  type="password"
                  value={confirmPassword}
                />
              </label>
              {error && (
                <p className="upload-feedback upload-error" role="alert">
                  {error}
                </p>
              )}
              <button className="submit-login" disabled={isSubmitting} type="submit">
                {isSubmitting ? 'Creating account…' : 'Create account'}
              </button>
            </form>
          )}
          <button
            className="auth-mode-toggle"
            disabled={isSubmitting}
            onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
            type="button"
          >
            {mode === 'login'
              ? "Don't have an account? Create one"
              : 'Already have an account? Log in'}
          </button>
        </div>
      </section>

      <footer className="site-footer">
        <span>Made for things worth keeping.</span>
        <span>SimplyCMS</span>
      </footer>
    </main>
  )
}

export default LoginPage
