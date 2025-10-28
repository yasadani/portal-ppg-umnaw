import React from 'react'

export default function Dashboard({ user }){
  return (
    <section className='py-12 bg-umn-50 min-h-[60vh]'>
      <div className='max-w-6xl mx-auto px-6'>
        <h2 className='text-2xl font-bold text-umn-700'>Dashboard</h2>
        <p className='text-gray-600 mt-2'>Halo, {user?.name ?? 'Tamu'}. Ini adalah placeholder dashboard — tambahkan modul nilai, jadwal, dan manajemen di sini.</p>

        <div className='mt-6 grid md:grid-cols-3 gap-4'>
          <div className='bg-white p-4 rounded-lg shadow'>
            <div className='text-sm text-gray-500'>Total Mahasiswa</div>
            <div className='text-2xl font-bold'>128</div>
          </div>
          <div className='bg-white p-4 rounded-lg shadow'>
            <div className='text-sm text-gray-500'>Mata Kuliah Aktif</div>
            <div className='text-2xl font-bold'>12</div>
          </div>
          <div className='bg-white p-4 rounded-lg shadow'>
            <div className='text-sm text-gray-500'>Pengumuman</div>
            <div className='text-2xl font-bold'>3</div>
          </div>
        </div>
      </div>
    </section>
  )
}
