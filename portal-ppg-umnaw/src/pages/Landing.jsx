import React from 'react'

export default function Landing({ onLogin }){
  return (
    <section className='py-16'>
      <div className='max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center'>
        <div>
          <h1 className='text-4xl font-bold text-umn-700'>Selamat Datang di Portal PPG</h1>
          <p className='mt-4 text-gray-600'>Platform akademik interaktif untuk dosen, mahasiswa, dan staf pengelola Program Profesi Guru.</p>
          <div className='mt-6 flex gap-3'>
            <button onClick={onLogin} className='btn-umn'>Masuk</button>
            <button onClick={()=>alert('Fitur nanti disiapkan')} className='border px-4 py-2 rounded-md'>Pelajari</button>
          </div>
        </div>
        <div>
          <div className='rounded-xl shadow-lg overflow-hidden bg-white'>
            <img src='https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop' alt='illustration' className='w-full h-80 object-cover' />
          </div>
        </div>
      </div>
    </section>
  )
}
