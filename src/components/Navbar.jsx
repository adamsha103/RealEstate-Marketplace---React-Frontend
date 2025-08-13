import React, {useState, useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom'
export default function Navbar(){
  const navigate = useNavigate()
  const [theme,setTheme] = useState(localStorage.getItem('theme')||'dark')
  useEffect(()=>{ document.documentElement.setAttribute('data-theme', theme==='light'?'light':''); localStorage.setItem('theme', theme) },[theme])
  return (
    <div className="navbar container">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="logo" onClick={()=>navigate('/') }>
          <div className="mark">🏡</div>
          <div className="text">RealEstate</div>
        </div>
        <nav className="navlinks">
          <Link to="/">Home</Link>
          <Link to="/listings">Listings</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
        </nav>
      </div>
      <div className="controls">
        {/* <input className="search-input" placeholder="Search properties..." onKeyDown={(e)=>{ if(e.key==='Enter'){ navigate('/listings?q='+encodeURIComponent(e.target.value)) }}} /> */}
        <button className="theme-btn" onClick={()=> setTheme(t=> t==='light'?'dark':'light') }>Theme</button>
      </div>
    </div>
    
  )
}
