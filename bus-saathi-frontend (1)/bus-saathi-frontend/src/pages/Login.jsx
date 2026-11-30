import { useState } from 'react'
import { useAuth } from '../auth.jsx'
import { api } from '../api.js'
import { navigate } from '../router.js'
import { Logo, useToast } from '../ui.jsx'

export default function Login({ role, startRegister = false }) {
  const isAdmin = role === 'admin'
  const { customerLogin, adminLogin } = useAuth()
  const toast = useToast()
  const [mode, setMode] = useState(startRegister ? 'register' : 'login')
  const [f, setF] = useState({ name: '', email: '', username: '', password: '' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setErr(''); setBusy(true)
    try {
      if (isAdmin) { await adminLogin(f.username, f.password); navigate('/admin') }
      else if (mode === 'register') {
        await api.customerRegister(f.name, f.email, f.password)
        await customerLogin(f.email, f.password)
        toast('Welcome to Bus Saathi!')
        navigate('/customer')
      } else { await customerLogin(f.email, f.password); navigate('/customer') }
    } catch (ex) { setErr(ex.message) } finally { setBusy(false) }
  }

  return (
    <div className={'auth ' + role}>
      <aside className="auth-side">
        <Logo light />
        <div>
          <h2>{isAdmin ? 'Run the fleet.' : 'Your seat is waiting.'}</h2>
          <p>{isAdmin
            ? 'Manage Neeta Travels and Purple Travels buses from a single RedBus console.'
            : 'Compare buses from every operator, see live seat availability and book instantly.'}</p>
        </div>
        <small>{isAdmin ? 'Admin console' : 'Customer portal'}</small>
      </aside>
      <main className="auth-main">
        <form className="auth-card" onSubmit={submit}>
          <a href="#/" className="back">← Back</a>
          <h1>{isAdmin ? 'Admin login' : mode === 'register' ? 'Create your account' : 'Customer login'}</h1>
          <p className="sub">{isAdmin ? 'Sign in with your admin username.' : mode === 'register' ? 'It takes less than a minute.' : 'Welcome back — log in to book your trip.'}</p>

          {!isAdmin && mode === 'register' && (
            <label>Full name<input value={f.name} onChange={set('name')} placeholder="Aarav Sharma" required autoFocus /></label>
          )}
          {isAdmin
            ? <label>Username<input value={f.username} onChange={set('username')} placeholder="admin" required autoFocus autoComplete="username" /></label>
            : <label>Email<input type="email" value={f.email} onChange={set('email')} placeholder="you@example.com" required autoComplete="email" /></label>}
          <label>Password
            <input type="password" value={f.password} onChange={set('password')} placeholder={mode === 'register' ? 'At least 6 characters' : '••••••••'} required
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'} />
          </label>

          {err && <div className="alert" role="alert">{err}</div>}
          <button className="btn primary block" disabled={busy}>{busy ? 'Please wait…' : isAdmin ? 'Log in as admin' : mode === 'register' ? 'Create account' : 'Log in'}</button>

          {!isAdmin && (
            <p className="switch">
              {mode === 'login'
                ? <>New here? <button type="button" className="link" onClick={() => { setMode('register'); setErr('') }}>Create an account</button></>
                : <>Already registered? <button type="button" className="link" onClick={() => { setMode('login'); setErr('') }}>Log in</button></>}
            </p>
          )}
          <p className="switch alt">{isAdmin ? <>Are you a customer? <a href="#/customer/login">Customer login</a></> : <>Are you an admin? <a href="#/admin/login">Admin login</a></>}</p>
        </form>
      </main>
    </div>
  )
}
