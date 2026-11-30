import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { Empty, inr, useToast } from '../ui.jsx'

export default function MyBookings() {
  const toast = useToast()
  const [list, setList] = useState(null)
  const load = () => api.myBookings().then(setList).catch((e) => { toast(e.message, 'err'); setList([]) })
  useEffect(() => { load() }, [])

  async function cancel(b) {
    if (!window.confirm(`Cancel booking #${b.id} (seats ${b.seats})?`)) return
    try { await api.cancel(b.id); toast('Booking cancelled'); load() } catch (e) { toast(e.message, 'err') }
  }
  const today = new Date().toISOString().slice(0, 10)

  return (
    <main className="page narrow">
      <h1 className="ph">My bookings</h1>
      {list === null && <div className="boot"><div className="spinner" /></div>}
      {list && list.length === 0 && <Empty title="No bookings yet" hint="Your tickets will show up here." />}
      <div className="stack">
        {(list || []).map((b) => (
          <article key={b.id} className={'bk ' + b.status.toLowerCase()}>
            <div className="bk-l">
              <div className="bc-head"><h3>{b.boarding} → {b.destination}</h3><span className={'pill ' + (b.status === 'CONFIRMED' ? 'ok' : 'bad')}>{b.status}</span></div>
              <p className="meta">{b.busName} · {b.operator}</p>
              <p className="meta">{b.travelDate} · Seats {b.seats} · {b.passengerName}</p>
              <p className="meta mono">#{b.id} · {b.paymentRef} · {b.paymentMethod}</p>
            </div>
            <div className="bk-r">
              <b>{inr(b.amount)}</b>
              {b.status === 'CONFIRMED' && b.travelDate >= today && <button className="btn danger sm" onClick={() => cancel(b)}>Cancel</button>}
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
