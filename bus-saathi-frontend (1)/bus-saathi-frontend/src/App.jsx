import { useEffect } from 'react'
import { useAuth } from './auth.jsx'
import { useRoute, navigate } from './router.js'
import { Navbar } from './ui.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import Buses from './pages/Buses.jsx'
import Book from './pages/Book.jsx'
import MyBookings from './pages/MyBookings.jsx'
import AdminBuses from './pages/AdminBuses.jsx'
import AdminBookings from './pages/AdminBookings.jsx'

const CUSTOMER_LINKS = [
  { to: '/customer', label: 'Find buses' },
  { to: '/customer/bookings', label: 'My bookings' },
]
const ADMIN_LINKS = [
  { to: '/admin', label: 'Manage buses' },
  { to: '/admin/bookings', label: 'All bookings' },
]

export default function App() {
  const path = useRoute()
  const { user, ready } = useAuth()

  const isCustomerArea = path.startsWith('/customer') && !path.startsWith('/customer/login') && !path.startsWith('/customer/register')
  const isAdminArea = path.startsWith('/admin') && !path.startsWith('/admin/login')

  // route guards
  useEffect(() => {
    if (!ready) return
    if (isCustomerArea && user?.role !== 'CUSTOMER') navigate('/customer/login')
    else if (isAdminArea && user?.role !== 'ADMIN') navigate('/admin/login')
    else if (user && (path === '/customer/login' || path === '/customer/register')) navigate(user.role === 'CUSTOMER' ? '/customer' : '/admin')
    else if (user && path === '/admin/login') navigate(user.role === 'ADMIN' ? '/admin' : '/customer')
  }, [path, user, ready, isCustomerArea, isAdminArea])

  if (!ready) return <div className="boot"><div className="spinner" /></div>

  let page = null
  let nav = null
  if (path === '/') page = <Landing />
  else if (path === '/customer/login') page = <Login role="customer" />
  else if (path === '/customer/register') page = <Login role="customer" startRegister />
  else if (path === '/admin/login') page = <Login role="admin" />
  else if (isCustomerArea && user?.role === 'CUSTOMER') {
    nav = CUSTOMER_LINKS
    const m = path.match(/^\/customer\/book\/(\d+)$/)
    if (m) page = <Book busId={Number(m[1])} />
    else if (path === '/customer/bookings') page = <MyBookings />
    else page = <Buses />
  } else if (isAdminArea && user?.role === 'ADMIN') {
    nav = ADMIN_LINKS
    page = path === '/admin/bookings' ? <AdminBookings /> : <AdminBuses />
  } else if (isCustomerArea || isAdminArea) {
    page = <div className="boot"><div className="spinner" /></div>
  } else page = <Landing />

  return (
    <>
      {nav && <Navbar links={nav} current={path.startsWith('/customer/book/') ? '/customer' : path} />}
      {page}
    </>
  )
}
