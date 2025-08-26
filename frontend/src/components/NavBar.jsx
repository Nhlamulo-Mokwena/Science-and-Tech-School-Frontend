import React from 'react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react';
import { Menu,X } from 'lucide-react';


const NavBar = () => {
  
  const activeLink = ({isActive}) => isActive 
        ? 'bg-green-400 p-2 rounded-lg text-white hv:bg-blue-600' 
        : 'p-2 rounded-lg text-gray-600 hover:bg-gray-100';

  const mobileActiveLink = ({isActive}) => isActive 
        ? 'border border-green-300 p-3 pl-9 pr-9' 
        : 'p-2 rounded-lg text-gray-500 hover:bg-gray-100';

  const [isOpen,setIsOpen] = useState(false);


  const changeIconState = () => {
    if(isOpen == false)
      setIsOpen(true)
    else
      setIsOpen(false)
  }

  return (

    <>

    {/* // desktop navigation bar */}
    <div className='bg-black text-white hidden md:block'>
      <div className='flex justify-between items-center p-5'>
        <h1 className='text-2xl'>Elegant Primary School</h1>
        <ul className='flex space-x-8'>
          <li><NavLink to="/" className={activeLink}>Home</NavLink></li>
          <li><NavLink to="/classes" className={activeLink}>Classes</NavLink></li>
          <li><NavLink to="/notices" className={activeLink}>Notices</NavLink></li>
          {/* <li><NavLink to="/about" className={activeLink}>About</NavLink></li> */}
          <li><NavLink to="/admin/home" className={activeLink}>Admin</NavLink></li>
        </ul>
      </div>
    </div>

      {/* mobile navigation */}
      <div className='block md:hidden'>
        <div className='bg-black text-white p-2'>
            <button 
              onClick={changeIconState}
              className=''
            >
              {isOpen ? <X size={50}/> : <Menu size={50}/>}
            </button>
        </div>
         {isOpen ? 
          <>
          <div className='bg-gray-700 text-white p-5 border-b border-green-400'>
            <ul className='flex flex-col justify-center items-center space-y-8'>
              <li><NavLink to="/" className={mobileActiveLink}>Home</NavLink></li>
              <li><NavLink to="/classes" className={mobileActiveLink}>Classes</NavLink></li>
              <li><NavLink to="/notices" className={mobileActiveLink}>Notices</NavLink></li>
              {/* <li><NavLink to="/about" className={mobileActiveLink}>About</NavLink></li> */}
              <li><NavLink to="/admin/home" className={mobileActiveLink}>Admin</NavLink></li>
            </ul>
          </div>
          </>
          : 
          ''
        }
      </div>
    </>
  )
}

export default NavBar