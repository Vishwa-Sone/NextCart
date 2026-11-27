import React from 'react'
import Navbar from '../Navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from '../../Pages/Home';
import Products from '../../Pages/Products';
import ViewMore from '../../Pages/ViewMore';
import AddProducts from './AddProducts';
import Users from './Users';
import AddUser from './AddUser';

const AdminPortal = () => {
  return (
    <>
     <Navbar/>
    <Routes>
      <Route element={<Home/>} path='/'/>
      <Route element={<Products/>} path='/products'/>
      <Route element={<ViewMore/>} path='/viewmore/:id'/>
      <Route element={<AddProducts/>} path='/addproducts'/>
      <Route element={<Users/>} path='/users'  />
      <Route element={<AddUser/>} path='/addusers' />
    </Routes>
    </>
  )
}

export default AdminPortal