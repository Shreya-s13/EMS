import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('')

    const submitHandler = (e)=>{
        e.preventDefault();
        handleLogin(email, password);
        setEmail('');
        setPassword(''); 
        
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center bg-zinc-900 '>
        <div className='border-2 border-green-700 px-14 py-24 rounded-xl'>
            <form
             onSubmit={(e)=>{
                submitHandler(e);
             }}
             className='flex flex-col items-start justify-center'>
              <h2 className='mt-4 mx-3'>Email</h2>
                <input
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value )
                }}
                 required 
                 className='border-2 border-green-700 outline-none px-8 py-3 mt-1 text-white bg-transparent rounded-full' type="email" placeholder='Enter your email' />
                 <h2 className='mt-4 mx-3'>Password</h2>
                <input
                  value={password}
                  onChange={(e)=>{
                    setPassword(e.target.value)
                  }}
                  required
                  className='border-2 border-green-700 outline-none px-8 py-3 mt-1 text-white bg-transparent rounded-full' type="password" placeholder='Enter your password' />
                 <button className='bg-green-700 px-8 py-3 my-7 mx-20 text-white rounded-full'>Login</button>
            </form>
        </div>

    </div>
  )
}

export default Login