import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export default function Services(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    axios.get(`${API}/api/services`).then(res=>{
      setItems(res.data); setLoading(false)
    }).catch(()=> setLoading(false))
  }, [])

  if (loading) return <p>Loading...</p>

  return (
    <section>
      <h2 className="text-3xl font-extrabold">Digital Services</h2>
      <p className="text-slate-600 mt-2">Logo design, resumes, videos, thumbnails, social posts & ads.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {items.map(s=>(
          <div key={s._id} className="p-5 rounded-2xl bg-white border flex flex-col">
            <h3 className="text-xl font-bold">{s.title}</h3>
            <p className="text-slate-600 mt-1 flex-1">{s.description}</p>
            <ul className="mt-3 list-disc list-inside text-sm text-slate-600">
              {(s.features || []).map((f,i)=>(<li key={i}>{f}</li>))}
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-2xl font-extrabold">Rs {s.price}</span>
              <Link to={`/order/service/${s._id}`} state={{ itemTitle: s.title }} className="px-4 py-2 rounded-xl bg-indigo-600 text-white">Order</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
