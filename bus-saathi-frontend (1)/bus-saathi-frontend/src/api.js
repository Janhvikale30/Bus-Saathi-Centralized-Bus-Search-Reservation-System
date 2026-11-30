// All calls go to the RedBus backend (port 9090). Login is a server session
// (JSESSIONID cookie), so every request is sent with credentials.
const BASE = import.meta.env.VITE_API_URL || ''

async function request(path, { method = 'GET', body } = {}) {
  let res
  try {
    res = await fetch(BASE + path, {
      method,
      credentials: 'include',
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Cannot reach the server. Is RedBus running on port 9090?', 0)
  }
  const text = await res.text()
  let data = null
  try { data = text ? JSON.parse(text) : null } catch { data = text }
  if (!res.ok) {
    let msg = (data && data.error) || (typeof data === 'string' && data) || null
    if (!msg) {
      if (res.status === 401) msg = 'Please log in again.'
      else if (res.status === 403) msg = 'You are not allowed to do that.'
      else if (res.status === 404) msg = 'Not found.'
      else msg = 'Something went wrong (' + res.status + ').'
    }
    throw new ApiError(msg, res.status)
  }
  return data
}

export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status }
}

// Operator string -> backend path segment
export function operatorKey(operator) {
  const o = (operator || '').toLowerCase()
  if (o.includes('neeta')) return 'neeta'
  if (o.includes('purple')) return 'purple'
  return null
}
export const OPERATORS = [
  { key: 'neeta', label: 'Neeta Travels' },
  { key: 'purple', label: 'Purple Travels' },
]

const num = (v) => (v === '' || v == null ? null : Number(v))
const cleanBus = (b) => ({
  busId: num(b.busId),
  busNo: b.busNo?.trim(),
  busName: b.busName?.trim(),
  boarding: b.boarding?.trim(),
  destination: b.destination?.trim(),
  departureTime: b.departureTime,
  arrivalTime: b.arrivalTime,
  fare: num(b.fare),
  totalSeats: num(b.totalSeats),
})

export const api = {
  // auth
  me: () => request('/api/auth/me'),
  customerLogin: (email, password) => request('/api/auth/customer/login', { method: 'POST', body: { email, password } }),
  customerRegister: (name, email, password) => request('/api/auth/customer/register', { method: 'POST', body: { name, email, password } }),
  adminLogin: (username, password) => request('/api/auth/admin/login', { method: 'POST', body: { username, password } }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),

  // buses (RedBus merges RedBus + Neeta + Purple)
  buses: () => request('/api/redbus/getAll'),
  createBus: (opKey, bus) => request(`/api/redbus/create${opKey}`, { method: 'POST', body: cleanBus(bus) }),
  updateBus: (opKey, bus) => request(`/api/redbus/${opKey}/update/${bus.busId}`, { method: 'PUT', body: { ...cleanBus(bus), operator: bus.operator } }),
  deleteBus: (opKey, busId) => request(`/api/redbus/${opKey}/delete/${busId}`, { method: 'DELETE' }),

  // bookings
  seats: (busId, date) => request(`/api/bookings/seats/${busId}?date=${encodeURIComponent(date)}`),
  book: (payload) => request('/api/bookings', { method: 'POST', body: payload }),
  myBookings: () => request('/api/bookings/my'),
  cancel: (id) => request(`/api/bookings/${id}/cancel`, { method: 'PUT' }),
  allBookings: () => request('/api/bookings'),
}
