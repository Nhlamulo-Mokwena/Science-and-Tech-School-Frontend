import React, { use, useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AdminRegisterPage = () => {

      
  const[name,setName] = useState('');
  const[surname,setSurname] = useState('');
  const[gender,setGender] = useState('female');
  const[age,setAge] = useState('');
  const[password,setPassword] = useState('')
  const[confirm_p,setConfirmPassword] = useState('')

  const validatePassword = (password,confirm_p) => {
      if(password == confirm_p){
        return true;
        console.log('true')
      }
      else{
        return false;
        console.log('false')
      }
  }

  const navigate = useNavigate();

  const registerAdmin = async (e) => {

    e.preventDefault();

    const admin = {
      'name': name,
      'surname': surname,
      'gender': gender,
      'age': age,
      'password': password
    }

    try{

      if(validatePassword(password,confirm_p)){

        const res = await axios.post("http://localhost:8081/api/register",
          admin
        )

        setName('')
        setSurname('')
        setGender('')
        setAge('')
        setPassword('')
        setConfirmPassword('')

        const message = 'Admin successful registered!';
        toast.success(message);

        navigate('/admin/login')

      }
      else{
        setPassword('')
        setConfirmPassword('')
        toast.error('Passwords not matching!')
      }
    }
    catch(error){
        setName('')
        setSurname('')
        setGender('')
        setAge('')
        setPassword('')
        setConfirmPassword('')
      toast.error('registeration failed!')
    }
  }

  return (
    <div className='bg-gray-900 text-white p-5'>
        <h1 className='text-center font-bold text-[20px] pb-7'>
          Register Admin
        </h1>
        <div className='w-full m-auto border-2 border-green-400 p-5 md:md:w-150 mb-22'>
          <form onSubmit={registerAdmin}>
            <div className='flex flex-col space-y-3 mb-3'>
              <label htmlFor="name">Username: </label>
              <input 
                required
                type="text" 
                name="name" 
                id="name" 
                className='p-2 rounded-2xl border-green-400 border'
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className='flex flex-col space-y-3 mb-3'>
              <label htmlFor="name">Surname: </label>
              <input 
                required
                type="text" 
                name="surname" 
                id="surname" 
                className='p-2 rounded-2xl border-green-400 border'
                values={surname}
                onChange={(e) => setSurname(e.target.value)}
              />
            </div>
            <div className='flex flex-col space-y-3 mb-3'>
              <label htmlFor="name">Gender: </label>
              <select 
                required
                name="gender" 
                id="gender"
                className='p-2 rounded-2xl border-green-400 border bg-gray-800'
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className='flex flex-col space-y-3 mb-3'>
              <label htmlFor="name">Age: </label>
              <input 
                required
                type="number" 
                name="age" 
                id="age" 
                className='p-2 rounded-2xl border-green-400 border'
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
            <div className='flex flex-col space-y-3 mb-3'>
              <label htmlFor="name">Password: </label>
              <input 
                required
                type="password" 
                name="password" 
                id="password" 
                className='p-2 rounded-2xl border-green-400 border'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className='flex flex-col space-y-3 mb-9'>
              <label htmlFor="name">Confirm password: </label>
              <input 
                required
                type="password" 
                name="c_password" 
                id="c_password" 
                className='p-2 rounded-2xl border-green-400 border'
                value={confirm_p}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <div className='flex flex-col space-y-3 mb-5'>
              <button 
                type="submit"
                className='bg-green-400 text-white p-2 rounded-2xl hover:bg-green-500'
              >
                  Register
              </button>
            </div>
          </form>
        </div>
    </div>
  )
}

export default AdminRegisterPage