import React, { useState } from 'react'
import { data, Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminLoginPage = () => {

  const[admin,setAdmin] = useState(null);
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [message,setMessage] = useState('');
  const navigate = useNavigate()

  const SubmitForm =  async (e) => {

    e.preventDefault();
    
    const formData = new FormData();
    formData.append('username',username);
    formData.append('password',password);

    try{
      const res = await axios.post("http://localhost:8081/api/login",
        formData
      )
      setMessage('Succes: '+ res.data);
      toast.success("Login successful!");

      // Clear form on success
      setUsername('');
      setPassword('');

      try{
        const res = await axios.get(`http://localhost:8081/api/admin/${username}`);
        const data = res.data;
        setAdmin(data);

        navigate(`/admin/login/home/${data.id}`);
      }
      catch(error){
        console.log('fetch failed')
      }
  
    }
    catch(error){
      const errorMsg = 'Error: Invalid login!';
      setMessage(errorMsg);
      toast.error(errorMsg);
      setPassword('');
    }

  }

  return (
    <div className='bg-gray-900 text-white p-5'>
      <h1 className='text-2xl mt-4 text-center mb-7'>
        Admin Login
      </h1>
      <div className='w-full m-auto border-2 border-green-400 p-5 md:w-120 mb-22'>
        <form onSubmit={SubmitForm}>
          <div className='flex flex-col mb-3'>
            <label htmlFor="Username" className='mb-2'>
              Username:
            </label>
            <input 
              type="text" 
              name="username" 
              id="username"
              className='border border-green-300 p-2 rounded-lg'
              onChange={(e) => setUsername(e.target.value)}
              value={username}
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor="Password" className='mb-2'>
              Password:
            </label>
            <input 
              type="password" 
              name="password" 
              id="password"
              className='border border-green-300 p-2 rounded-lg'
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>
          <div className='flex flex-col'>
            <button 
              type='submit' 
              className='mt-8 bg-green-400 p-2 rounded-2xl hover:bg-green-500 hover:cursor-pointer'
            >
              Login
            </button>
          </div>
        </form>
        <div className='text-center mt-4'>
          No account? <span> </span> 
          <Link to={'/admin/login/register'} className='hover:text-green-400'>
            register
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminLoginPage