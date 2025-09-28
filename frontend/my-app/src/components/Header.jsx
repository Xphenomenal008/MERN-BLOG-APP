import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div className='flex justify-between items-center px-6 py-3 bg-gradient-to-r from-[#F5F1E9] to-[#EDE0D4] shadow-md'>
      <Link to='/' className='text-[#1C2526] font-semibold text-2xl hover:text-[#D94A2F] transition-colors'>
        Zanshin
      </Link>
      <div className='flex space-x-8'>
        <Link to='/login' className='text-[#1C2526] hover:text-[#D94A2F] transition-colors'>
          Login
        </Link>
        <Link to='/register' className='text-[#1C2526] hover:text-[#D94A2F] transition-colors'>
          Register
        </Link>
      </div>
    </div>
  );
};

export default Header;