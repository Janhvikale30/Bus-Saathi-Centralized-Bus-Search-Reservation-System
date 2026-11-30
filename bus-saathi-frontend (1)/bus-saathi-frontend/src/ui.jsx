import { createContext, useContext, useState, useCallback } from 'react'
import { useAuth } from './auth.jsx'
import { navigate } from './router.js'

export const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN')

export function Logo({ light }) {
  return (
    <a href="#/" className={'logo' + (light ? ' light' : '')}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#0e6b5c" />
        <rect x="6" y="8" width="20" height="13" rx="3" fill="#f2a900" />
        <rect x="8.5" y="10.5" width="6" height="4.5" rx="1" fill="#fff" opacity=".9" />
        <rect x="17.5" y="10.5" width="6" height="4.5" rx="1" fill="#fff" opacity=".9" />
        <circle cx="11" cy="24" r="2.2" fill="#fff" />
        <circle cx="21" cy="24" r="2.2" fill="#fff" />
      </svg>
      <span>Bus <b>Saathi</b></span>
    </a>
  )
}

export function Navbar({ links = [], current }) {
  const { user, logout } = useAuth()
  return (
    <header className="nav">
      <div className="nav-in">
        <Logo />
        <nav>
          {links.map((l) => (
            <a key={l.to} href={'#' + l.to} className={current === l.to ? 'on' : ''}>{l.label}</a>
          ))}
        </nav>
        <div className="nav-user">
          {user && (
            <>
              <span className="who">
                <i className={'role ' + user.role.toLowerCase()}>{user.role === 'ADMIN' ? 'Admin' : 'Customer'}</i>
                {user.name}
              </span>
              <button className="btn ghost sm" onClick={async () => { await logout(); navigate('/') }}>Log out</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

/* ---------- toasts ---------- */
const ToastCtx = createContext(() => {})
export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }) {
  const [items, setItems] = useState([])
  const push = useCallback((msg, kind = 'ok') => {
    const id = Math.random()
    setItems((x) => [...x, { id, msg, kind }])
    setTimeout(() => setItems((x) => x.filter((t) => t.id !== id)), 4200)
  }, [])
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {items.map((t) => <div key={t.id} className={'toast ' + t.kind}>{t.msg}</div>)}
      </div>
    </ToastCtx.Provider>
  )
}

export function Modal({ title, onClose, children, wide }) {
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={'modal' + (wide ? ' wide' : '')} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-h">
          <h3>{title}</h3>
          <button className="x" onClick={onClose} aria-label="Close">×</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export const Empty = ({ title, hint }) => (
  <div className="empty"><div className="empty-ico">🚌</div><h4>{title}</h4>{hint && <p>{hint}</p>}</div>
)
