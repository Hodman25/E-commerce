import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  return (
    <div>

      <div className="max-w-4xl mx-auto pt-16">

<Header />

<Outlet />

<Footer />

      </div>


    </div>
  )
}
