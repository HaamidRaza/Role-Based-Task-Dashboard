import React from 'react'

const Failed = ({data}) => {
  return (
      
        <div className='h-full w-[300px] flex-shrink-0 p-5 bg-gray-500 rounded-xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-500 text-sm px-3 py-1 rounded font-semibold'>{data.category}</h3>
            <h4 className='text-sm' >{data.date}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-bold'>{data.title}</h2>
        <p className='text-sm mt-2 font-semibold'>
            {data.description}
        </p>
        <div className='mt-6'>
            <button className='w-full bg-red-500 rounded font-medium py-1 px-2 text-xs'>Failed</button>
        </div>
        </div>    
  )
}

export default Failed