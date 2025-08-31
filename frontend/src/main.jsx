import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Shop from './pages/Shop.jsx'
import Order from './pages/Order.jsx'
import Payment from './pages/Payment.jsx'
import Layout from './shared/Layout.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/shop" element={<Shop/>} />
          <Route path="/order/:type/:id" element={<Order/>} />
          <Route path="/payment" element={<Payment/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
