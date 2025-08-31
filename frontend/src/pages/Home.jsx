import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="text-center py-16">
      <h1 className="text-4xl md:text-5xl font-extrabold">Professional Services & Popular Products</h1>
      <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
        Logo design, resume writing, video editing, thumbnails, social posts, ad creatives — plus a curated shop of useful products.
      </p>
      <div className="mt-8 flex gap-4 justify-center">
        <Link to="/services" className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold">Explore Services</Link>
        <Link to="/shop" className="px-6 py-3 rounded-xl bg-white border font-semibold">Browse Shop</Link>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-6 text-left">
        {[
          {title:'20% Advance, 80% COD',desc:'Pay safely via Easypaisa/JazzCash/SadaPay/NayaPay.'},
          {title:'Fast Delivery',desc:'Digital orders delivered via WhatsApp/Email.'},
          {title:'Satisfaction First',desc:'Revisions included where applicable.'},
        ].map((f,i)=>(
          <div key={i} className="p-6 rounded-2xl bg-white border">
            <h3 className="text-xl font-bold">{f.title}</h3>
            <p className="text-slate-600 mt-2">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
