import { Logo } from '../ui.jsx'

export default function Landing() {
  return (
    <div className="landing">
      <header className="land-top"><Logo /></header>
      <main className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Neeta Travels · Purple Travels · RedBus</p>
          <h1>Ek jagah, <em>saari</em> buses.</h1>
          <p className="lead">Search every route across our travel partners, pick your seat on a live seat map and book in under a minute.</p>
          <div className="role-cards">
            <a href="#/customer/login" className="role-card customer">
              <span className="rc-ico">🎫</span>
              <b>I’m a Customer</b>
              <small>Search buses, choose seats, pay and manage tickets</small>
              <span className="rc-go">Continue →</span>
            </a>
            <a href="#/admin/login" className="role-card admin">
              <span className="rc-ico">🛠️</span>
              <b>I’m an Admin</b>
              <small>Add, update and remove Neeta &amp; Purple buses</small>
              <span className="rc-go">Admin login →</span>
            </a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="route-card">
            <div className="rt-row"><span className="dot a" /><div><small>From</small><b>Pune</b></div><span className="time">21:30</span></div>
            <div className="rt-line"><span>9h 15m</span></div>
            <div className="rt-row"><span className="dot b" /><div><small>To</small><b>Mumbai</b></div><span className="time">06:45</span></div>
            <div className="mini-seats">
              {Array.from({ length: 20 }).map((_, i) => <i key={i} className={[3, 4, 9, 12, 13, 17].includes(i) ? 'x' : i === 6 ? 'sel' : ''} />)}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
