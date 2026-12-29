import { Bell, ChevronDown, Menu, Search, Settings, UserRound } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ title, onMenuClick }) {
  const [accountOpen, setAccountOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="page-heading">
        <button className="menu-button" onClick={onMenuClick} aria-label="Open menu"><Menu size={22} /></button>
        <div><p className="eyebrow">Infrastructure intelligence <span>/</span> {title}</p><h1>{title}</h1></div>
      </div>
      <div className="navbar-actions">
        <label className="search-box"><Search size={18} /><input placeholder="Search infrastructure..." /></label>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={20} /><span /></button>
        <div className="account-menu-wrap"><button className="profile-button" onClick={() => setAccountOpen((isOpen) => !isOpen)} aria-expanded={accountOpen} aria-haspopup="menu"><div className="avatar">C</div><span className="profile-name">CESA</span><ChevronDown size={16} /></button>{accountOpen && <div className="account-menu" role="menu"><button role="menuitem"><UserRound size={15} /> Account</button><button role="menuitem"><Settings size={15} /> Preferences</button></div>}</div>
      </div>
    </header>
  )
}
