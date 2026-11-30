import { useEffect, useMemo, useState } from 'react'
import { api } from '../api.js'
import { navigate } from '../router.js'
import { Empty, inr, useToast } from '../ui.jsx'

const norm = (s) => (s || '').toString().toLowerCase().trim()

export default function Buses() {
  const toast = useToast()
  const [buses, setBuses] = useState(null)
  const [q, setQ] = useState({ id: '', from: '', to: '', op: 'all', sort: 'time' })
  const set = (k) => (e) => setQ({ ...q, [k]: e.target.value })

  useEffect(() => { api.buses().then(setBuses).catch((e) => { toast(e.message, 'err'); setBuses([]) }) }, [])

  const places = useMemo(() => [...new Set((buses || []).flatMap((b) => [b.boarding, b.destination]).filter(Boolean))].sort(), [buses])
  const operators = useMemo(() => [...new Set((buses || []).map((b) => b.operator).filter(Boolean))], [buses])

  const list = useMemo(() => {
    let r = (buses || []).filter((b) =>
      (!q.id || String(b.busId) === q.id.trim() || norm(b.busName).includes(norm(q.id)) || norm(b.busNo).includes(norm(q.id))) &&
      (!q.from || norm(b.boarding).includes(norm(q.from))) &&
      (!q.to || norm(b.destination).includes(norm(q.to))) &&
      (q.op === 'all' || b.operator === q.op))
    const by = { time: (a, b) => (a.departureTime || '').localeCompare(b.departureTime || ''), fare: (a, b) => a.fare - b.fare, fareDesc: (a, b) => b.fare - a.fare }
    return [...r].sort(by[q.sort])
  }, [buses, q])

  const swap = () => setQ({ ...q, from: q.to, to: q.from })
  const clear = () => setQ({ id: '', from: '', to: '', op: 'all', sort: 'time' })
  const dirty = q.id || q.from || q.to || q.op !== 'all'

  return (
    <main className="page">
      <section className="searchbar">
        <h1>Where to next?</h1>
        <div className="sb-grid">
          <label>From<input list="places" value={q.from} onChange={set('from')} placeholder="Boarding point" /></label>
          <button className="swap" onClick={swap} title="Swap" aria-label="Swap from and to">⇄</button>
          <label>To<input list="places" value={q.to} onChange={set('to')} placeholder="Destination" /></label>
          <label>Bus ID / name / number<input value={q.id} onChange={set('id')} placeholder="e.g. 101 or Shivneri" /></label>
        </div>
        <datalist id="places">{places.map((p) => <option key={p} value={p} />)}</datalist>
      </section>

      <div className="toolbar">
        <div className="chips">
          <button className={'chip' + (q.op === 'all' ? ' on' : '')} onClick={() => setQ({ ...q, op: 'all' })}>All operators</button>
          {operators.map((o) => <button key={o} className={'chip' + (q.op === o ? ' on' : '')} onClick={() => setQ({ ...q, op: o })}>{o}</button>)}
        </div>
        <div className="tb-right">
          <span className="count">{buses ? `${list.length} bus${list.length === 1 ? '' : 'es'}` : ''}</span>
          <select value={q.sort} onChange={set('sort')} aria-label="Sort">
            <option value="time">Earliest departure</option>
            <option value="fare">Fare: low to high</option>
            <option value="fareDesc">Fare: high to low</option>
          </select>
          {dirty && <button className="btn ghost sm" onClick={clear}>Clear</button>}
        </div>
      </div>

      {buses === null && <div className="boot"><div className="spinner" /></div>}
      {buses && list.length === 0 && <Empty title="No buses found" hint="Try different cities or clear your filters." />}
      <div className="bus-list">
        {list.map((b) => (
          <article key={b.busId} className="bus-card">
            <div className="bc-main">
              <div className="bc-head">
                <h3>{b.busName || b.busNo}</h3>
                <span className={'op ' + (b.operator || '').split(' ')[0].toLowerCase()}>{b.operator || 'RedBus'}</span>
              </div>
              <p className="meta">Bus ID #{b.busId} · {b.busNo}</p>
              <div className="trip">
                <div><b>{b.departureTime || '--:--'}</b><small>{b.boarding}</small></div>
                <div className="trip-line"><i /></div>
                <div><b>{b.arrivalTime || '--:--'}</b><small>{b.destination}</small></div>
              </div>
            </div>
            <div className="bc-side">
              <div className="fare">{inr(b.fare)}<small>per seat</small></div>
              <div className="seats-left">{b.totalSeats} seats</div>
              <button className="btn primary" onClick={() => navigate('/customer/book/' + b.busId)}>Select seats</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
