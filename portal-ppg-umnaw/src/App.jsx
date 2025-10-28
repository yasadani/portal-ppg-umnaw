import React, { useState } from 'react'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

export default function App(){
  const [route, setRoute] = useState('landing') // simple client-side routing for placeholders
  const [user, setUser] = useState(null)

  return (
    <div className='min-h-screen bg-umn-50 text-gray-800'>
      <nav className='bg-white shadow-sm'>
        <div className='max-w-6xl mx-auto px-6 py-4 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 rounded-full bg-umn-500 text-white flex items-center justify-center font-bold'>P</div>
            <div className='font-semibold text-umn-700'>Portal PPG - UMN Al Washliyah</div>
          </div>
          <div className='flex items-center gap-3'>
            <button onClick={()=>{ setRoute('landing') }} className='text-sm'>Beranda</button>
            <button onClick={()=>{ setRoute('login') }} className='text-sm'>Masuk</button>
            <button onClick={()=>{ setRoute('dashboard') }} className='text-sm'>Dashboard</button>
          </div>
        </div>
      </nav>

      <main>
        {route === 'landing' && <Landing onLogin={()=>setRoute('login')} />}
        {route === 'login' && <Login onSuccess={(u)=>{ setUser(u); setRoute('dashboard') }} />}
        {route === 'dashboard' && <Dashboard user={user} />}
      </main>
    </div>
  )
}
