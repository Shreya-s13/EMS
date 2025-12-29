import React from 'react'
import Header from '../others/Header'
import TasksListsNumbers from '../others/TasksListsNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({data}) => {
  console.log(data);
  
  return (
    <div className='p-5 h-screen w-full bg-zinc-800'>
      
        <Header data = {data} />
        <TasksListsNumbers data = {data} />
        <TaskList data = {data} />
    </div>
  )
}

export default EmployeeDashboard
