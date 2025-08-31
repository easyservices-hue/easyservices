import React, { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export default function Order(){
  const { type, id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '',
    paymentMethod: 'Advance 20%', notes: ''
  })
  const itemTitle = location.state?.itemTitle || 'Selected Item'

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = { ...form, itemType: type, itemId: id, itemTitle }
      const res = await axios.post(`${API}/api/orders`, payload)
      if (res.data?.ok) {
        alert('Order placed! Please send 20% advance to one of the numbers on Payment page.')
        navigate('/payment')
      } else {
        alert('Something went wrong.')
      }
    } catch (e) {
      alert('Failed to place order.')
    }
  }

  return (
    <section className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-extrabold">Order — {itemTitle}</h2>
      <p className="text-slate-600 mt-2">Pay 20% advance via Easypaisa/JazzCash/SadaPay/NayaPay. Remaining 80% on delivery/completion.</p>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="block text-sm">Full Name</label>
          <input className="w-full mt-1 px-4 py-2 border rounded-xl" required
            value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm">Phone / WhatsApp</label>
            <input className="w-full mt-1 px-4 py-2 border rounded-xl" required
              value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})}/>
          </div>
          <div>
            <label className="block text-sm">Email (optional)</label>
            <input type="email" className="w-full mt-1 px-4 py-2 border rounded-xl"
              value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
          </div>
        </div>
        <div>
          <label className="block text-sm">Address (for COD)</label>
          <input className="w-full mt-1 px-4 py-2 border rounded-xl"
            value={form.address} onChange={e=>setForm({...form, address:e.target.value})}/>
        </div>
        <div>
          <label className="block text-sm">Payment Method</label>
          <select className="w-full mt-1 px-4 py-2 border rounded-xl"
            value={form.paymentMethod} onChange={e=>setForm({...form, paymentMethod:e.target.value})}>
            <option>Advance 20%</option>
            <option>Cash on Delivery</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Notes</label>
          <textarea className="w-full mt-1 px-4 py-2 border rounded-xl" rows="3"
            value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})}></textarea>
        </div>
        <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white">Place Order</button>
      </form>
    </section>
  )
}
