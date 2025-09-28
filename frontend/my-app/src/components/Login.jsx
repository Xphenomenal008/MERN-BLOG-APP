import React from 'react';
import Header from './Header';

const Login = () => {
  return (
    <>
    <Header></Header>
    <div className='bg-gradient-to-b from-[#F5F1E9] to-[#EDE0D4] min-h-screen flex items-center justify-center'>
      <div className='bg-white p-6 rounded-lg shadow-md w-full max-w-md'>
        <h2 className='text-[#1C2526] text-2xl font-semibold mb-4'>Login to Zanshin</h2>
        <form>
          <div className='mb-4'>
            <label className='block text-[#1C2526] text-sm font-medium mb-2' htmlFor='email'>
              Email
            </label>
            <input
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
              type='password'
              id='password'
              className='w-full p-2 border border-[#1C2526]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D94A2F]'
              placeholder='Enter your password'
            />
          </div>
          <button
            type='submit'
            className='w-full bg-[#D94A2F] text-white p-2 rounded-md hover:bg-[#B33A20] transition-colors'
          >
            Login
          </button>
        </form>
      </div>
    </div>
    </>
  );
};

export default Login;