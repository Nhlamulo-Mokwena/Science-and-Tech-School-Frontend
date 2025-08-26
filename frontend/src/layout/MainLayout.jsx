import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/ReactToastify.css'

const MainLayout = () => {
  return (
    <>
      <ToastContainer/>
      <NavBar/>
      <Outlet/>
    </>
  )
}

export default MainLayout