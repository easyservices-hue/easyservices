import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export default function Shop(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    axios.get(`${API}/api/products`).then(res=>{
      setItems(res.data); setLoading(false)
    }).catch(()=> setLoading(false))
  }, [])

  if (loading) return <p>Loading...</p>

  return (
    <section>
      <h2 className="text-3xl font-extrabold">Shop — Popular Products</h2>
      <p className="text-slate-600 mt-2">Electronics, accessories and more.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {items.map(p=>(
          <div key={p._id} className="p-5 rounded-2xl bg-white border flex flex-col">
            <img src={p.image} alt={p.title} className="rounded-xl aspect-video object-cover"/>
            <h3 className="text-xl font-bold mt-3">{p.title}</h3>
            <p className="text-slate-600 mt-1 flex-1">{p.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-2xl font-extrabold">Rs {p.price}</span>
              <Link to={`/order/product/${p._id}`} state={{ itemTitle: p.title }} className="px-4 py-2 rounded-xl bg-indigo-600 text-white">Order</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
