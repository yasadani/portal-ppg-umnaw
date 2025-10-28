import React, { useState } from 'react'

export default function Login({ onSuccess }){
  const [nip, setNip] = useState('')
  const [pass, setPass] = useState('')

  function submit(e){
    e.preventDefault()
    // placeholder: accept any non-empty credentials
    if(nip.trim() && pass.trim()){
      onSuccess({ name: 'Pengguna PPG', nip })
    } else {
      alert('Masukkan NIP dan password (contoh placeholder)')
    }
  }

  return (
    <section className='py-16'>
      <div className='max-w-md mx-auto bg-white rounded-xl shadow p-6'>
        <h3 className='text-xl font-semibold text-umn-700 mb-4'>Masuk ke Portal</h3>
        <form onSubmit={submit} className='space-y-3'>
          <div>
            <label className='text-sm'>NIP / Username</label>
            <input value={nip} onChange={e=>setNip(e.target.value)} className='mt-1 p-2 border rounded w-full' />
          </div>
          <div>
            <label className='text-sm'>Password</label>
            <input type='password' value={pass} onChange={e=>setPass(e.target.value)} className='mt-1 p-2 border rounded w-full' />
          </div>
          <div className='flex justify-end'>
            <button type='submit' className='btn-umn'>Masuk</button>
          </div>
        </form>
      </div>
    </section>
  )
}
