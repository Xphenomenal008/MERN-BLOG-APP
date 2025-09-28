import React from 'react';
import { Link } from 'react-router-dom';

const Blog = ({ title = 'Musashi’s Path', body = 'A journey through the wilderness of self-discovery...', author = 'Takehiko Inoue', date = 'Sep 27, 2025', image = '037-Krishna.jpg' }) => {
  return (
    <article className='mb-12 border-b border-[#1C2526]/10 pb-6 last:border-b-0 flex flex-col md:flex-row'>
      <img
        className='w-full md:w-1/3 h-64 object-cover rounded-l-md mb-4 md:mb-0'
        src={image}
        alt={title}
      />
      <div className='md:w-2/3 md:pl-6'>
        <h3 className='text-[#1C2526] text-2xl font-bold mb-2 hover:text-[#D94A2F] transition-colors'>
          <Link to={`/chronicle/${title.toLowerCase().replace(/\s+/g, '-')}`}>{title}</Link>
        </h3>
        <p className='text-[#1C2526]/70 text-lg mb-4'>{body.slice(0, 150)}...</p>
        <div className='flex justify-between items-center text-sm text-[#1C2526]/50'>
          <span>By {author}</span>
          <span>{date}</span>
        </div>
      </div>
    </article>
  );
};

export default Blog;