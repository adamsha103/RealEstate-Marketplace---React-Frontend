import React,{useMemo} from 'react'
import data from '../data/properties.json'
import ListingCard from '../components/ListingCard.jsx'
import { useSearchParams } from 'react-router-dom'

export default function Listings(){
  const [searchParams]=useSearchParams(); const q = searchParams.get('q')||''
  const addToCart = (p)=>{ const cart = JSON.parse(localStorage.getItem('cart')||'[]'); const exists = cart.find(i=>i.id===p.id); if(exists) exists.qty = (exists.qty||1)+1; else cart.push({...p,qty:1}); localStorage.setItem('cart', JSON.stringify(cart)); alert('Added to cart') }
  const toggleWish=(id)=>{ const w = JSON.parse(localStorage.getItem('wishlist')||'[]'); if(w.includes(id)) localStorage.setItem('wishlist', JSON.stringify(w.filter(x=>x!==id))); else { w.push(id); localStorage.setItem('wishlist', JSON.stringify(w)) }; alert('Wishlist updated') }
  const filtered = useMemo(()=>{ let list = data.slice(); const query = q.trim().toLowerCase(); if(query) list = list.filter(p=> (p.title+' '+p.city+' '+p.address+' '+p.description).toLowerCase().includes(query)); return list },[q])
  return (<div className="container"><h2>All Listings</h2><div className="listings-grid">{filtered.map(p=> <ListingCard key={p.id} p={p} onAdd={addToCart} onToggleWish={toggleWish} />)}</div></div>)
}
