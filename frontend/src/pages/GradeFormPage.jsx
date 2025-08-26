import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios'
import Loader from '../components/Loader';
import { toast } from 'react-toastify';

const GradeFormPage = () => {

  const [grade,setGrade] =  useState([]);
  const [loading,setLoading] = useState(true);
  const {id} = useParams()

  const [name,setName] = useState('');
  const [description,setDescription] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get(`http://localhost:8081/api/grade/${id}`);
        setGrade(res.data);
      }
      catch(error){
        console.log(error,"failed fetching data!")
      }
      finally{
        setLoading(false)
      }
    }

    fetchData();
  },[])

  const submitForm = (event) => {
    event.preventDefault();

    const subject = {
      "name": name,
      "description": description
    }

    try{
      const res = axios.post(`http://localhost:8081/api/subject/${id}`,
        subject
      )

      setName('');
      setDescription('');

      toast.success(`${grade.grade} subject successfully added!`);
    }
    catch(error){
      toast.error(error,"error sending data!")
    }
  }

  return (
    <>
      {
      loading ? <Loader loading={loading}/> :
        <div className='bg-gray-900 text-white p-5 pb-7'>
      <h1 className='text-center uppercase font-semibold mb-7'>
        Add {grade.grade} Subject Form
      </h1>
      <div className='border-2 border-green-400 rounded-2xl p-5 w-full m-auto md:w-170'>
        <form onSubmit={submitForm}>
          <div className='flex flex-col mb-5'>
            <label className='uppercase' htmlFor="name">name: </label>
            <input 
              type="text" 
              name="name" 
              id="name" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='p-2 border border-green-400 rounded-2xl'
            />
          </div>
          <div className='flex flex-col mb-5'>
            <label className='uppercase' htmlFor="name">description: </label>
            <textarea
              name='description'
              id='desc'
              rows={6}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='p-2 border border-green-400 rounded-2xl'
            >
            </textarea>
          </div>
          <div className='flex flex-col mb-5 pt-5'>
            <button 
              type="submit"
              className='p-2 bg-green-400 rounded-2xl'
            >
              add subject
            </button>
          </div>
        </form>
      </div>
    </div>
      }
    </>
  )
}

export default GradeFormPage