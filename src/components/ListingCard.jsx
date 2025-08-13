import React from 'react'
export default function ListingCard({p,onAdd,onToggleWish,isWish}){
  return (
    <div className="card">
      <img src={p.images[0]} alt={p.title} />
      <div className="card-body">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'start'}}>
          <div style={{fontWeight:700}}>{p.title}</div>
          <div style={{textAlign:'right'}}>
            <div className="price">₹{p.price.toLocaleString()}</div>
            <div className="meta">{p.city}</div>
          </div>
        </div>
        <p style={{marginTop:8,color:'var(--muted)'}}>{p.description}</p>
        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button className="btn" onClick={()=> onAdd && onAdd(p)}>Add to Cart</button>
          <button className="btn" onClick={()=> onToggleWish && onToggleWish(p.id)} style={{background:'transparent',color:'var(--text)',border:'1px solid rgba(255,255,255,0.06)'}}>{isWish? '♥' : '♡'}</button>
        </div>
      </div>
    </div>
  )
}
