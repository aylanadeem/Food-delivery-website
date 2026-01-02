import React from 'react'

function Categories({ categories, filter }) {
  return (
    <div className='max-w-6xl mx-auto py-6 px-4'>
      <div className='flex flex-wrap gap-4 justify-start'>
        {categories.map((item, index) => (
          <div
            key={index}
            onClick={() => filter(item.name)}  
            className='flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow hover:shadow-lg transition cursor-pointer
                       w-full sm:w-auto sm:flex-[0_0_auto]'
          >
            <span className='text-emerald-600 text-2xl'>{item.icon}</span>
            <span className='text-gray-700 font-medium text-sm sm:text-base'>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Categories
