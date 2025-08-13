import React from 'react'
import SearchBar from '../components/SearchBar.jsx'
import ListingCard from '../components/ListingCard.jsx'
import data from '../data/properties.json'
import './Home.css';

export default function Home(){
  const featured = data.slice(0,3)
  const addToCart = (p)=>{
    const cart = JSON.parse(localStorage.getItem('cart')||'[]')
    const exists = cart.find(i=>i.id===p.id)
    if(exists) exists.qty = (exists.qty||1)+1; else cart.push({...p,qty:1})
    localStorage.setItem('cart', JSON.stringify(cart)); alert('Added to cart')
  }
  const toggleWish=(id)=>{
    const w = JSON.parse(localStorage.getItem('wishlist')||'[]'); if(w.includes(id)) localStorage.setItem('wishlist', JSON.stringify(w.filter(x=>x!==id))); else w.push(id); localStorage.setItem('wishlist', JSON.stringify(w)); alert('Wishlist updated')
  }
  return (
    <div>
   

      <section className="hero container">
        <div className="hero-left">
          <h1>Find Your Dream Home</h1>
          <p>Verified listings in top cities — modern, secure, and beautiful.</p>
          <SearchBar />
        </div>
      </section>

      <section className="container">
        <div className="section-title"><h2>Featured Listings</h2></div>
        <div className="listings-grid">
          {featured.map(p=> <ListingCard key={p.id} p={p} onAdd={addToCart} onToggleWish={toggleWish} />)}
        </div>
      </section>
    </div>
  )
}
