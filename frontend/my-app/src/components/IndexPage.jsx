import React from 'react';
import Header from './Header';
import Blog from './Blog';

const IndexPage = () => {
  return (
    <div className='bg-gradient-to-b from-[#F5F1E9] to-[#EDE0D4] min-h-screen'>
      <Header />
      <div className='pt-6 px-4 max-w-6xl mx-auto'>
        <div className='space-y-12'>
          <Blog />
          <Blog
            title='Kojiro’s Challenge'
            body='A duel that shaped a legend in the misty dawn...'
            author='Anonymous Ronin'
            date='Sep 26, 2025'
            image='037-Krishna.jpg'
          />
          <Blog
            title='The Way of the Sword'
            body='Reflections on Musashi’s teachings amidst the chaos...'
            author='Miyamoto Musashi'
            date='Sep 25, 2025'
            image='037-Krishna.jpg'
          />
        </div>
      </div>
    </div>
  );
};

export default IndexPage;