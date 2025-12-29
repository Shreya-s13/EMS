import React, { useState } from 'react'

const CreateTask = () => {

  const [taskTitle, setTaskTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignTo, setAssignTo] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');



  const submitHandler = (e)=>{
    e.preventDefault();
    
  }
  return (
    <div>
      <form className='flex flex-wrap w-full items-start justify-between bg-zinc-800 p-10 rounded'>
        <div
        onSubmit={(e)=>{
          submitHandler(e);
        }}
         className='w-2/5'>
            <div>
            <h3 className='text-sm text-zinc-300 mb-1'>Task Title</h3>
            <input 
            value={taskTitle}
            onChange={(e)=>{
              setTaskTitle(e.target.value)
            }}
            className='text-base py-1 px-2 mb-4 w-4/5  rounded outline-none bg-transparent border-[1px] border-gray-400' type="text" placeholder='MAke a UI design' />
            </div>
            <div>
            <h3 className='text-sm text-zinc-300 mb-1'>Date</h3>
            <input
            value={date}
            onChange={(e)=>{
              setDate(e.target.value)
            }}
             className='text-base py-1 px-2 mb-4 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' type="date" />
            </div>
            <div>
            <h3 className='text-sm text-zinc-300 mb-1'>Assign to</h3>
            <input
            value={assignTo}
            onChange={(e)=>{
              setAssignTo(e.target.value)
            }}
             className='text-base py-1 px-2 mb-4 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' type="text" placeholder='employee name' />
            </div>
            <div>
            <h3 className='text-sm text-zinc-300 mb-1'>Category</h3>
            <input 
            value={category}
            onChange={(e)=>{
              setCategory(e.target.value)
            }}
            className='text-base py-1 px-2 mb-4 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' type="text" placeholder='design,dev, etc' />
            </div>
        </div>
            
            
            <div className='w-2/5 flex-col items-start'>
            <h3 className='text-sm text-zinc-300 mb-1'>Description</h3>
            <textarea 
            value={description}
            onChange={(e)=>{
              setDescription(e.target.value)
            }}
             className='text-base py-1 px-2 mb-4 w-4/5  rounded outline-none bg-transparent border-[1px] border-gray-400' name="" id="" cols={40} rows={7} ></textarea>
            <button className='bg-emerald-500 px-5 py-3 text-sm mt-5 rounded hover:bg-emerald-600 w-[80%]'>Create Task</button>
            </div>
            
       </form>
    </div>
  )
}

export default CreateTask
