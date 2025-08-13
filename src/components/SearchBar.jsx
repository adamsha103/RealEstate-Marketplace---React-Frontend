import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
export default function SearchBar({initial=''}){
  const [q,setQ]=useState(initial); const navigate=useNavigate()
  const submit=(e)=>{ e?.preventDefault(); if(q.trim()) navigate('/listings?q='+encodeURIComponent(q)) }
  return (<form onSubmit={submit} style={{display:'flex',gap:8}}><input placeholder="Search properties..." value={q} onChange={e=>setQ(e.target.value)} /><button className="btn" type="submit">Search</button></form>)
}
