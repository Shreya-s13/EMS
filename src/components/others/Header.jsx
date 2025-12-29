import React from 'react'

const Header = ({data}) => {
  
const logOutUser =()=>{
  localStorage.removeItem('loggedInUser');
  window.location.reload();
}

  return (
    <div className='flex p-5 items-center justify-between bg-transparent '>
      <h1 className='text-2xl font-medium bg-transparent'>Hello <br/> <span className='text-3xl font-semibold bg-transparent'> {data.username} 👋 </span></h1>
      <button 
      onClick={logOutUser}
      className='bg-red-500 px-3 py-2 text-white font-medium  rounded text-2xl'>Log out</button>
    </div>
  )
}

export default Header
 