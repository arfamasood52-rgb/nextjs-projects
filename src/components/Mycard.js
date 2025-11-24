'use client'
import React from 'react'
import Link from 'next/link'

function MyCard({ image, title, date, address, id }) {
  return (
    <div className='flex bg-white rounded-xl w-[80%] m-7 shadow-md hover:shadow-lg transition'>
      {/* Image Section */}
      <img src={image} alt={title} className='w-[250px] h-[180px] object-cover rounded-l-xl' />

      {/* Text Section */}
      <div className='flex flex-col justify-between p-5 flex-1'>
        <div>
          <h2 className='font-bold text-gray-800 text-xl'>{title}</h2>
          <p className='text-gray-500'>{date}</p>
          <p className='text-gray-600'>{address}</p>
        </div>

        {/* Explore Button */}
        <div className='flex justify-end mt-3'>
          <Link href={`/explore/${id}`}>
            <button className='bg-emerald-500 hover:bg-emerald-600 text-white py-2 px-5 rounded-md transition'>
              Explore Event
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default MyCard
