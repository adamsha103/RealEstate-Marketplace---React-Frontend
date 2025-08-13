import React from 'react'
import data from '../data/properties.json'
import { Link } from 'react-router-dom'
export default function Wishlist(){ const w = JSON.parse(localStorage.getItem('wishlist')||'[]'); const items = data.filter(p=> w.includes(p.id)); if(items.length===0) return <div className='container'><h2>Your wishlist is empty</h2></div>; return (<div className='container'><h2>Your Wishlist</h2><div className='wishlist-grid'>{items.map(i=> (<Link key={i.id} to={'/property/'+i.id} style={{textDecoration:'none'}}><div className='card'><img src={i.images[0]} alt={i.title} /><div className='card-body'><div style={{fontWeight:700}}>{i.title}</div><div className='meta'>{i.city}</div></div></div></Link>))}</div></div>) }
