import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='h-full w-[25%] px-5 flex-shrink-0 rounded-xl bg-blue-400 '>
        <div className='flex items-center justify-between py-5'>
          <h4 className='py-1 px-3 rounded bg-red-500'>{data.category}</h4>
          <h3>{data.taskDate}</h3>
        </div>
        <h2 className='text-2xl font-semibold'>{data.taskTitle}</h2>
         <p className='text-sm mt-2 mb-10'>{data.taskDescription}</p>

         <div className='flex items-center justify-center'>
         <h3 className='bg-green-600 rounded text-sm px-3 py-1 mb-0.5'>Completed</h3>
         </div>
      </div>
  )
}

export default CompleteTask
