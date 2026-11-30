import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { Empty, inr, useToast } from '../ui.jsx'

export default function AdminBookings() {
  const toast = useToast()
  const [list, setList] = useState(null)
  useEffect(() => { api.allBookings().then(setList).catch((e) => { toast(e.message, 'err'); setList([]) }) }, [])
  const revenue = (list || []).filter((b) => b.status === 'CONFIRMED').reduce((s, b) => s + (b.amount || 0), 0)

  return (
    <main className="page wide">
      <h1 className="ph">All bookings</h1>
      <p className="sub">Every ticket booked by customers.</p>
      <div className="stats">
        <div className="stat"><small>Bookings</small><b>{(list || []).length}</b></div>
        <div className="stat"><small>Confirmed revenue</small><b>{inr(revenue)}</b></div>
      </div>
      {list === null && <div className="boot"><div className="spinner" /></div>}
      {list && list.length === 0 && <Empty title="No bookings yet" />}
      {list && list.length > 0 && (
        <div className="table-wrap">
          <table className="tbl">
            <thead><tr><th>ID</th><th>Customer</th><th>Bus</th><th>Route</th><th>Date</th><th>Seats</th><th className="r">Amount</th><th>Status</th></tr></thead>
            <tbody>
              {list.map((b) => (
                <tr key={b.id}>
                  <td className="mono">#{b.id}</td>
                  <td><b>{b.passengerName}</b><small>{b.customerEmail}</small></td>
                  <td><b>{b.busName}</b><small>{b.operator}</small></td>
                  <td>{b.boarding} → {b.destination}</td>
                  <td className="nowrap">{b.travelDate}</td>
                  <td>{b.seats}</td>
                  <td className="r">{inr(b.amount)}</td>
                  <td><span className={'pill ' + (b.status === 'CONFIRMED' ? 'ok' : 'bad')}>{b.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}
