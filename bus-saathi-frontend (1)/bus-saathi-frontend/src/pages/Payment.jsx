import { useState } from 'react'
import { inr } from '../ui.jsx'

// STATIC payment interface. Nothing here is sent anywhere — only the chosen
// method name (UPI / CARD / NETBANKING / WALLET) is passed to the booking API.
const METHODS = [
  { key: 'UPI', label: 'UPI', ico: '⚡' },
  { key: 'CARD', label: 'Card', ico: '💳' },
  { key: 'NETBANKING', label: 'Net banking', ico: '🏦' },
  { key: 'WALLET', label: 'Wallet', ico: '👛' },
]
const BANKS = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank', 'Bank of Baroda']
const WALLETS = ['Paytm', 'PhonePe', 'Amazon Pay', 'Mobikwik']

export default function Payment({ amount, passenger, onPay, onBack }) {
  const [m, setM] = useState('UPI')
  const [busy, setBusy] = useState(false)
  const [card, setCard] = useState({ no: '', name: passenger || '', exp: '', cvv: '' })
  const [bank, setBank] = useState(BANKS[0])
  const [wallet, setWallet] = useState(WALLETS[0])
  const [vpa, setVpa] = useState('')

  const fmtCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  const fmtExp = (v) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d }

  async function pay(e) {
    e.preventDefault()
    setBusy(true)
    await new Promise((r) => setTimeout(r, 1100)) // pretend to talk to a payment gateway
    try { await onPay(m) } catch { setBusy(false) }
  }

  return (
    <form className="pay" onSubmit={pay}>
      <div className="demo-note">Demo payment screen — no real money is charged.</div>
      <h3>Choose payment method</h3>
      <div className="pm-tabs" role="tablist">
        {METHODS.map((x) => (
          <button type="button" role="tab" aria-selected={m === x.key} key={x.key} className={'pm' + (m === x.key ? ' on' : '')} onClick={() => setM(x.key)}>
            <span>{x.ico}</span>{x.label}
          </button>
        ))}
      </div>

      <div className="pm-body">
        {m === 'UPI' && (
          <>
            <label>UPI ID<input value={vpa} onChange={(e) => setVpa(e.target.value)} placeholder="yourname@upi" /></label>
            <div className="qr" aria-hidden="true">{Array.from({ length: 49 }).map((_, i) => <i key={i} className={(i * 7 + i * i) % 3 === 0 ? 'on' : ''} />)}</div>
            <p className="hint center">or scan with any UPI app</p>
          </>
        )}
        {m === 'CARD' && (
          <>
            <label>Card number<input inputMode="numeric" value={card.no} onChange={(e) => setCard({ ...card, no: fmtCard(e.target.value) })} placeholder="1234 5678 9012 3456" /></label>
            <label>Name on card<input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} placeholder="Full name" /></label>
            <div className="two">
              <label>Expiry<input inputMode="numeric" value={card.exp} onChange={(e) => setCard({ ...card, exp: fmtExp(e.target.value) })} placeholder="MM/YY" /></label>
              <label>CVV<input type="password" inputMode="numeric" maxLength={4} value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '') })} placeholder="•••" /></label>
            </div>
          </>
        )}
        {m === 'NETBANKING' && (
          <label>Select your bank
            <select value={bank} onChange={(e) => setBank(e.target.value)}>{BANKS.map((b) => <option key={b}>{b}</option>)}</select>
          </label>
        )}
        {m === 'WALLET' && (
          <div className="wallets">
            {WALLETS.map((w) => (
              <label key={w} className={'wallet' + (wallet === w ? ' on' : '')}>
                <input type="radio" name="wallet" checked={wallet === w} onChange={() => setWallet(w)} />{w}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="row between">
        <button type="button" className="btn ghost" onClick={onBack} disabled={busy}>← Change seats</button>
        <button className="btn primary" disabled={busy}>{busy ? 'Processing…' : `Pay ${inr(amount)}`}</button>
      </div>
    </form>
  )
}
