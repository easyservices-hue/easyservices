import React from 'react'

export default function Payment(){
  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-extrabold">Payment Options</h2>
      <p className="text-slate-600 mt-2">Send <b>20% advance</b> to any one of the following accounts. Mention your name and order title in the reference.</p>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white border">
          <h3 className="text-xl font-bold">JazzCash</h3>
          <p className="mt-2">Account: <b>03006447909</b></p>
          <p>Name: <b>Muhammad ALi</b></p>
        </div>
        <div className="p-5 rounded-2xl bg-white border">
          <h3 className="text-xl font-bold">Easypaisa</h3>
          <p className="mt-2">Account: <b>03006447909</b></p>
          <p>Name: <b>Muhammad Ali</b></p>
        </div>
        <div className="p-5 rounded-2xl bg-white border">
          <h3 className="text-xl font-bold">SadaPay</h3>
          <p className="mt-2">Account: <b>03068196464</b></p>
          <p>Name: <b>Fawad Haider</b></p>
        </div>
        <div className="p-5 rounded-2xl bg-white border">
          <h3 className="text-xl font-bold">NayaPay</h3>
          <p className="mt-2">Account: <b>03146977215</b></p>
          <p>Name: <b>Hamza Akbar</b></p>
        </div>
      </div>
      <p className="text-slate-600 mt-6">Remaining <b>80% on delivery/completion</b> (COD or bank transfer).</p>
      <p className="mt-3">WhatsApp for confirmation: <a href="https://wa.me/923068196464" className="text-indigo-600 underline">+92 306 8196464</a></p>
    </section>
  )
}
