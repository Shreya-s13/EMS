import React from 'react'

const AcceptTask = ({data}) => {
  console.log(data)
  return (
    <div className='h-full w-[25%] px-5 flex-shrink-0 rounded-xl bg-teal-400 '>
        <div className='flex items-center justify-between py-5'>
          <h4 className='py-1 px-3 rounded bg-red-500'>{data.category}</h4>
          <h3>{data.taskDate}</h3>
        </div>
        <h2 className='text-2xl font-semibold'>{data.taskTitle}</h2>
         <p className='text-sm mt-2 mb-10'>{data.taskDescription}</p>

         <div className=' flex items-center justify-between p-3'>
            <button className='bg-green-500 text-sm rounded px-3 py-1'>Complete</button>
            <button className='bg-red-500 text-sm rounded px-3 py-1'>Fail</button>
         </div>
      </div>
  )
}

export default AcceptTask
