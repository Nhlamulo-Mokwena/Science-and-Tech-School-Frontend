import React from 'react'
import { useState,useEffect } from 'react'
import { useParams,Link } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';

const AdminPage = () => {

  // const [admin,setAdmin] = useState(null);
  // const {id} =  useParams();
  // const [loading,setLoading] = useState(true);

  // useEffect(() => {

  //   const fetchData = async () => {
  //     try{
  //       const res = await axios.get(`http://localhost:8081/api/data/${id}`)
  //       const data = res.data;
  //       setAdmin(data);
  //     }
  //     catch(error){
  //       console.log('error fetching admin data')
  //     }
  //     finally{
  //       setLoading(false);
  //     }
  //   }

  //   fetchData();
  // },[id])

  return (
    <div className='bg-gray-900 text-white'>
      <div className='mb-9 shadow bg-gray-800'>
          <div className='flex justify-between p-5'>
            <h1 className='bg-green-400 p-2 rounded-lg font-semibold'>Welcome Admin</h1>
            <Link to={'/'} className='bg-red-500 p-2 rounded-lg hover:bg-red-600'>
              Logout
            </Link>
          </div> 
        </div>
        <div className='p-5 pb-45'>
          <h1 className='text-center text-2xl font-semibold'>
            Admin Operations
          </h1>
          <div className='mt-7 grid gap-5 md:grid-cols-3'>
            <Link 
              className='bg-gray-700 p-9 h-35 shadow rounded-2xl flex justify-center items-center
              hover:transition hover:cursor-pointer text-green-400 uppercase'
              to={'/admin/home/add-grades'}
            >
              Add Grades
            </Link>
            <Link 
              className='bg-gray-700 p-9 h-35 shadow rounded-2xl flex justify-center items-center
              hover:transition hover:cursor-pointer text-green-400 uppercase'
              to={'/admin/home/add-subjects'}
            >
              Add Subjects
            </Link>
            <Link 
              className='bg-gray-700 p-9 h-35 shadow rounded-2xl flex justify-center items-center
              hover:transition hover:cursor-pointer text-green-400 uppercase'
              to={'/admin/home/add-notices'}
            >
              Add Notices
            </Link>
            <Link 
              className='bg-gray-700 p-9 h-35 shadow rounded-2xl flex justify-center items-center
              hover:transition hover:cursor-pointer text-green-400 uppercase'
              to={'/admin/home/delete-course'}
            >
              Delete Course
            </Link>
            <Link 
              className='bg-gray-700 p-9 h-35 shadow rounded-2xl flex justify-center items-center
              hover:transition hover:cursor-pointer text-green-400 uppercase'
              to={'/admin/home/update-course'}
            >
              Update Course
            </Link>
          </div>
        </div>
    </div>
  )
}

export default AdminPage