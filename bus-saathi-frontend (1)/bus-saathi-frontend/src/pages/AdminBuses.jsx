import { useEffect, useMemo, useState } from 'react'
import { api, OPERATORS, operatorKey } from '../api.js'
import { Empty, Modal, inr, useToast } from '../ui.jsx'

const blank = { busId: '', busNo: '', busName: '', operatorKey: 'neeta', boarding: '', destination: '', departureTime: '', arrivalTime: '', fare: '', totalSeats: 40 }

export default function AdminBuses() {
  const toast = useToast()
  const [buses, setBuses] = useState(null)
  const [form, setForm] = useState(null) // null | {mode:'add'|'edit', ...}
  const [op, setOp] = useState('all')
  const [search, setSearch] = useState('')

  const load = () => api.buses().then(setBuses).catch((e) => { toast(e.message, 'err'); setBuses([]) })
  useEffect(() => { load() }, [])

  const rows = useMemo(() => (buses || []).filter((b) =>
    (op === 'all' || operatorKey(b.operator) === op) &&
    (!search || [b.busId, b.busName, b.busNo, b.boarding, b.destination].join(' ').toLowerCase().includes(search.toLowerCase()))
  ).sort((a, b) => a.busId - b.busId), [buses, op, search])

  const nextId = () => Math.max(100, ...(buses || []).map((b) => b.busId || 0)) + 1

  async function remove(b) {
    const k = operatorKey(b.operator)
    if (!k) return toast('This bus has no Neeta/Purple operator, so it cannot be deleted from here.', 'err')
    if (!window.confirm(`Delete bus #${b.busId} (${b.busName || b.busNo}) from ${b.operator} and RedBus?`)) return
    try { await api.deleteBus(k, b.busId); toast('Bus deleted'); load() } catch (e) { toast(e.message, 'err') }
  }

  const counts = { all: (buses || []).length, neeta: 0, purple: 0 }
  ;(buses || []).forEach((b) => { const k = operatorKey(b.operator); if (k) counts[k]++ })

  return (
    <main className="page wide">
      <div className="ph-row">
        <div>
          <h1 className="ph">Manage buses</h1>
          <p className="sub">Neeta Travels and Purple Travels buses, managed through RedBus.</p>
        </div>
        <button className="btn primary" onClick={() => setForm({ mode: 'add', ...blank, busId: nextId() })}>+ Add bus</button>
      </div>

      <div className="stats">
        <div className="stat"><small>Total buses</small><b>{counts.all}</b></div>
        <div className="stat"><small>Neeta Travels</small><b>{counts.neeta}</b></div>
        <div className="stat"><small>Purple Travels</small><b>{counts.purple}</b></div>
      </div>

      <div className="toolbar">
        <div className="chips">
          {[['all', 'All'], ...OPERATORS.map((o) => [o.key, o.label])].map(([k, l]) => (
            <button key={k} className={'chip' + (op === k ? ' on' : '')} onClick={() => setOp(k)}>{l}</button>
          ))}
        </div>
        <input className="search" placeholder="Search id, name, city…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {buses === null && <div className="boot"><div className="spinner" /></div>}
      {buses && rows.length === 0 && <Empty title="No buses yet" hint="Click “Add bus” to create the first one." />}
      {rows.length > 0 && (
        <div className="table-wrap">
          <table className="tbl">
            <thead><tr><th>Bus ID</th><th>Bus name</th><th>Operator</th><th>Boarding</th><th>Destination</th><th>Timing</th><th className="r">Fare</th><th className="r">Seats</th><th /></tr></thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.busId}>
                  <td className="mono">#{b.busId}</td>
                  <td><b>{b.busName}</b><small>{b.busNo}</small></td>
                  <td><span className={'op ' + (b.operator || '').split(' ')[0].toLowerCase()}>{b.operator}</span></td>
                  <td>{b.boarding}</td>
                  <td>{b.destination}</td>
                  <td className="nowrap">{b.departureTime} → {b.arrivalTime}</td>
                  <td className="r">{inr(b.fare)}</td>
                  <td className="r">{b.totalSeats}</td>
                  <td className="acts">
                    <button className="btn ghost sm" onClick={() => setForm({ mode: 'edit', ...b, operatorKey: operatorKey(b.operator) })}>Edit</button>
                    <button className="btn danger sm" onClick={() => remove(b)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {form && <BusForm init={form} onClose={() => setForm(null)} onSaved={() => { setForm(null); load() }} />}
    </main>
  )
}

function BusForm({ init, onClose, onSaved }) {
  const toast = useToast()
  const edit = init.mode === 'edit'
  const [f, setF] = useState(init)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setErr('')
    if (!f.operatorKey) return setErr('Choose Neeta Travels or Purple Travels.')
    if (Number(f.fare) <= 0) return setErr('Fare must be greater than 0.')
    if (Number(f.totalSeats) < 1) return setErr('Seats must be at least 1.')
    setBusy(true)
    try {
      const operator = OPERATORS.find((o) => o.key === f.operatorKey).label
      if (edit) await api.updateBus(f.operatorKey, { ...f, operator })
      else await api.createBus(f.operatorKey, { ...f, operator })
      toast(edit ? 'Bus updated' : 'Bus added')
      onSaved()
    } catch (ex) { setErr(ex.message); setBusy(false) }
  }

  return (
    <Modal title={edit ? `Edit bus #${f.busId}` : 'Add a bus'} onClose={onClose} wide>
      <form onSubmit={submit} className="form-grid">
        <label>Bus ID<input type="number" min="1" value={f.busId} onChange={set('busId')} required disabled={edit} /></label>
        <label>Operator
          <select value={f.operatorKey || ''} onChange={set('operatorKey')} disabled={edit && !!init.operatorKey} required>
            {!f.operatorKey && <option value="">Select…</option>}
            {OPERATORS.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
          </select>
        </label>
        <label>Bus name<input value={f.busName || ''} onChange={set('busName')} placeholder="Shivneri Express" required /></label>
        <label>Bus number<input value={f.busNo || ''} onChange={set('busNo')} placeholder="MH12 AB 1234" required /></label>
        <label>Boarding point<input value={f.boarding || ''} onChange={set('boarding')} placeholder="Pune" required /></label>
        <label>Destination point<input value={f.destination || ''} onChange={set('destination')} placeholder="Mumbai" required /></label>
        <label>Departure time<input type="time" value={f.departureTime || ''} onChange={set('departureTime')} required /></label>
        <label>Arrival time<input type="time" value={f.arrivalTime || ''} onChange={set('arrivalTime')} required /></label>
        <label>Fare (₹)<input type="number" min="1" step="1" value={f.fare ?? ''} onChange={set('fare')} required /></label>
        <label>Seats available<input type="number" min="1" max="60" value={f.totalSeats ?? ''} onChange={set('totalSeats')} required /></label>
        {err && <div className="alert full" role="alert">{err}</div>}
        <div className="form-actions full">
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={busy}>{busy ? 'Saving…' : edit ? 'Save changes' : 'Add bus'}</button>
        </div>
      </form>
    </Modal>
  )
}
