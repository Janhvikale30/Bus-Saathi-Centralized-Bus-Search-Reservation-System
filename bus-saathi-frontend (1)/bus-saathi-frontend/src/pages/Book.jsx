import { useEffect, useMemo, useState } from 'react'
import { api } from '../api.js'
import { navigate } from '../router.js'
import { inr, useToast } from '../ui.jsx'
import { useAuth } from '../auth.jsx'
import Payment from './Payment.jsx'

const todayISO = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}
const MAX = 6

export default function Book({ busId }) {
  const toast = useToast()
  const { user } = useAuth()
  const [bus, setBus] = useState(null)
  const [missing, setMissing] = useState(false)
  const [date, setDate] = useState(todayISO())
  const [booked, setBooked] = useState([])
  const [loadingSeats, setLoadingSeats] = useState(false)
  const [sel, setSel] = useState([])
  const [passenger, setPassenger] = useState(user?.name || '')
  const [step, setStep] = useState('seats') // seats -> pay -> done
  const [ticket, setTicket] = useState(null)

  useEffect(() => {
    api.buses().then((all) => {
      const b = all.find((x) => x.busId === busId)
      b ? setBus(b) : setMissing(true)
    }).catch((e) => { toast(e.message, 'err'); setMissing(true) })
  }, [busId])

  const loadSeats = () => {
    if (!bus || !date) return
    setLoadingSeats(true)
    api.seats(busId, date)
      .then((r) => { setBooked(r.booked || []); setSel((s) => s.filter((n) => !(r.booked || []).includes(n))) })
      .catch((e) => { toast(e.message, 'err'); setBooked([]) })
      .finally(() => setLoadingSeats(false))
  }
  useEffect(loadSeats, [bus, date])

  const total = (bus?.fare || 0) * sel.length
  const toggle = (n) => {
    if (booked.includes(n)) return
    setSel((s) => s.includes(n) ? s.filter((x) => x !== n) : s.length >= MAX ? (toast(`You can book up to ${MAX} seats at a time`, 'err'), s) : [...s, n].sort((a, b) => a - b))
  }

  if (missing) return <main className="page narrow"><div className="empty"><h4>Bus not found</h4><a className="btn primary" href="#/customer">Back to search</a></div></main>
  if (!bus) return <div className="boot"><div className="spinner" /></div>

  const seatsAvail = bus.totalSeats - booked.length

  if (step === 'done' && ticket) {
    return (
      <main className="page narrow">
        <div className="ticket-wrap">
          <div className="success-badge">✓</div>
          <h1>Booking confirmed</h1>
          <p className="sub">Your seats are reserved. Have a safe journey!</p>
          <div className="ticket">
            <div className="tk-top">
              <div><small>{ticket.operator}</small><h3>{ticket.busName}</h3></div>
              <span className="pill ok">{ticket.status}</span>
            </div>
            <div className="trip big">
              <div><b>{ticket.boarding}</b><small>{bus.departureTime}</small></div>
              <div className="trip-line"><i /></div>
              <div><b>{ticket.destination}</b><small>{bus.arrivalTime}</small></div>
            </div>
            <dl className="tk-grid">
              <div><dt>Date</dt><dd>{ticket.travelDate}</dd></div>
              <div><dt>Seats</dt><dd>{ticket.seats}</dd></div>
              <div><dt>Passenger</dt><dd>{ticket.passengerName}</dd></div>
              <div><dt>Paid</dt><dd>{inr(ticket.amount)} · {ticket.paymentMethod}</dd></div>
              <div><dt>Booking ID</dt><dd>#{ticket.id}</dd></div>
              <div><dt>Payment ref</dt><dd>{ticket.paymentRef}</dd></div>
            </dl>
          </div>
          <div className="row center">
            <a className="btn primary" href="#/customer/bookings">View my bookings</a>
            <a className="btn ghost" href="#/customer">Book another</a>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <a href="#/customer" className="back">← Back to results</a>
      <div className="book-grid">
        <section className="panel">
          <div className="bc-head">
            <h2>{bus.busName || bus.busNo}</h2>
            <span className={'op ' + (bus.operator || '').split(' ')[0].toLowerCase()}>{bus.operator}</span>
          </div>
          <div className="trip big">
            <div><b>{bus.boarding}</b><small>{bus.departureTime}</small></div>
            <div className="trip-line"><i /></div>
            <div><b>{bus.destination}</b><small>{bus.arrivalTime}</small></div>
          </div>

          {step === 'seats' ? (
            <>
              <div className="date-row">
                <label>Travel date<input type="date" min={todayISO()} value={date} onChange={(e) => { setDate(e.target.value); setSel([]) }} /></label>
                <div className="avail"><b>{loadingSeats ? '…' : seatsAvail}</b> of {bus.totalSeats} seats available</div>
              </div>

              <div className="legend">
                <span><i className="s free" />Available</span><span><i className="s sel" />Selected</span><span><i className="s bkd" />Booked</span>
              </div>
              <div className={'deck' + (loadingSeats ? ' loading' : '')}>
                <div className="driver">🛞 Front</div>
                <div className="grid">
                  {Array.from({ length: bus.totalSeats }, (_, i) => i + 1).map((n) => {
                    const state = booked.includes(n) ? 'bkd' : sel.includes(n) ? 'sel' : 'free'
                    return (
                      <button key={n} disabled={state === 'bkd'} className={'seat ' + state + ((n - 1) % 4 === 1 ? ' aisle' : '')}
                        onClick={() => toggle(n)} aria-label={`Seat ${n} ${state === 'bkd' ? 'booked' : state === 'sel' ? 'selected' : 'available'}`} aria-pressed={state === 'sel'}>
                        {n}
                      </button>
                    )
                  })}
                </div>
              </div>
            </>
          ) : (
            <Payment
              amount={total}
              passenger={passenger}
              onBack={() => setStep('seats')}
              onPay={async (method) => {
                try {
                  const t = await api.book({ busId, travelDate: date, seats: sel, passengerName: passenger, paymentMethod: method })
                  setTicket(t); setStep('done')
                } catch (e) {
                  toast(e.message, 'err')
                  if (e.status === 409) { setStep('seats'); loadSeats() }
                  throw e
                }
              }}
            />
          )}
        </section>

        <aside className="panel summary">
          <h3>Booking summary</h3>
          <dl className="sum">
            <div><dt>Date</dt><dd>{date}</dd></div>
            <div><dt>Seats</dt><dd>{sel.length ? sel.join(', ') : '—'}</dd></div>
            <div><dt>Fare × seats</dt><dd>{inr(bus.fare)} × {sel.length}</dd></div>
          </dl>
          <div className="total"><span>Total</span><b>{inr(total)}</b></div>
          {step === 'seats' && (
            <>
              <label>Passenger name<input value={passenger} onChange={(e) => setPassenger(e.target.value)} placeholder="As on ID card" /></label>
              <button className="btn primary block" disabled={!sel.length || !passenger.trim()} onClick={() => setStep('pay')}>Proceed to payment</button>
              <p className="hint">Select up to {MAX} seats.</p>
            </>
          )}
        </aside>
      </div>
    </main>
  )
}
