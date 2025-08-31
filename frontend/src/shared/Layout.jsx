import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function Layout(){
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/" className="text-xl font-extrabold">EasyServices</a>
          <div className="flex gap-4 text-sm">
            <NavLink to="/services" className={({isActive})=> (isActive?'text-indigo-600':'text-slate-600 hover:text-slate-900')}>Services</NavLink>
            <NavLink to="/shop" className={({isActive})=> (isActive?'text-indigo-600':'text-slate-600 hover:text-slate-900')}>Shop</NavLink>
            <NavLink to="/payment" className={({isActive})=> (isActive?'text-indigo-600':'text-slate-600 hover:text-slate-900')}>Payment</NavLink>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Outlet/>
      </main>
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-500">
          © {new Date().getFullYear()} EasyServices — WhatsApp: +92 3068196464 — Email: easyservices098@gmail.com
        </div>
      </footer>
    </div>
  )
}
