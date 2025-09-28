import { useEffect, useState } from 'react';
import './App.css';
 
import axios from "axios"; 
import { Navigate, Route , Routes } from 'react-router-dom';
import IndexPage from './components/IndexPage';
import Login from './components/Login';
import Register from './components/Register';
 

function App() {
   


  return (

    <div className='bg-white '>
          <Routes>
           <Route path='/' element={<IndexPage></IndexPage>}></Route>
           <Route path='/login' element={<Login></Login>}></Route>
           <Route path='/register' element={<Register></Register>}></Route>
          </Routes>
    </div>

  );
}

export default App;
