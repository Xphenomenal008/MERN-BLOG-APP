import React, { useRef, useState } from 'react';
import Header from './Header';
import { tr } from '@faker-js/faker';

const Register = () => {
      const [showotp,setshow]=useState(false)
      const [showotpbtn,setshowbtn]=useState(false)
      const name=useRef()
      const pass=useRef()
      const email=useRef()
      const Otp=useRef()

      const handleclick=(e)=>{
        setshow(true)
        setshowbtn(true)
        e.preventDefault()
        const username=name.current.value
        const password=pass.current.value
        const emails=email.current.value
        
       console.log(username,password,emails)
    
      }

      const otpclick=(e)=>{
        e.preventDefault()
        if(showotp){
         const otp=Otp.current.value
         console.log(otp)
        }
      }

  return (
    <>
    <Header>   
    </Header>
    <div className='bg-gradient-to-b from-[#F5F1E9] to-[#EDE0D4] min-h-screen flex items-center justify-center'>
      <div className='bg-white p-6 rounded-lg shadow-md w-full max-w-md'>
        <h2 className='text-[#1C2526] text-2xl font-semibold mb-4'>Register for Zanshin</h2>
        <form>
          <div className='mb-4'>
            <label className='block text-[#1C2526] text-sm font-medium mb-2' htmlFor='name'>
              Name
            </label>
            <input
            ref={name}
              type='text'
              id='name'
              className='w-full p-2 border border-[#1C2526]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D94A2F]'
              placeholder='Enter your name'
            />
          </div>
          <div className='mb-4'>
            <label className='block text-[#1C2526] text-sm font-medium mb-2' htmlFor='email'>
              Email
            </label>
            <input
            ref={email}
              type='email'
              id='email'
              className='w-full p-2 border border-[#1C2526]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D94A2F]'
              placeholder='Enter your email'
            />
          </div>
          <div className='mb-4'>
            <label className='block text-[#1C2526] text-sm font-medium mb-2' htmlFor='password'>
              Password
            </label>
            <input
            ref={pass}
              type='password'
              id='password'
              className='w-full p-2 border border-[#1C2526]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D94A2F]'
              placeholder='Enter your password'
            />
          </div>
          {
            showotp?<div className='mb-4'>
            <label className='block text-[#1C2526] text-sm font-medium mb-2' htmlFor='password'>
              Otp
            </label>
            <input
            ref={Otp}
              type='Otp'
              id='Otp'
              className='w-full p-2 border border-[#1C2526]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D94A2F]'
              placeholder='Enter your Otp'
            />
          </div>:""
          }

          {
            showotpbtn?<button
          onClick={otpclick}
            type='submit'
            className='w-full bg-[#D94A2F] text-white p-2 rounded-md hover:bg-[#B33A20] transition-colors'
          >
            verify
          </button>:<button
          onClick={handleclick}
            type='submit'
            className='w-full bg-[#D94A2F] text-white p-2 rounded-md hover:bg-[#B33A20] transition-colors'
          >
            Register
          </button>
          }

        </form>
      </div>
    </div>
    </>
  );
};

export default Register;