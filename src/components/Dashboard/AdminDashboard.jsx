 import React from 'react'
import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTasks from '../others/AllTasks'
 
 const AdminDashboard = ({data}) => {
   return (
     <div className='bg-zinc-900 h-full w-full px-10 pb-10 '>
       <Header data = {data} />
       <CreateTask />
       <AllTasks />

     </div>
   )
 }
 
 export default AdminDashboard
 