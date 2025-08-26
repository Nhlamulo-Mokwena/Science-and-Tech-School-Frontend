import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';

const DeleteSubjectForm = () => {

  const [subject,setSubject] = useState(null);
  const [loading,setLoading] = useState(true);
  const { id,subject_id } = useParams();

  const [subjectName,setSubjectName] = useState('');
  const [description,setDescription] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get(`http://localhost:8081/api/subject/${id}/${subject_id}`)
        setSubject(res.data);
        setSubjectName(res.data.name);
        setDescription(res.data.description);
      }
      catch(error){
        console.log(error,"error fetching data!");
        setSubject('');
        setDescription('');
      }
      finally{
        setLoading(false);
      }
    }
    
    fetchData();
  },[id,subject_id])

  const submitForm = async (event) => {
    event.preventDefault();

    try{
      const res = await axios.delete(`http://localhost:8081/api/delete/subject/${id}/${subject_id}`);
      toast.success("subject is successfully deleted!");
      navigate(`/admin/home/delete-course/${id}`);
    }
    catch(error){
      toast.error('failed deleting subject!')
      console.log(error)
    }

  }

  return (
    <div className='bg-gray-900 text-white p-5'>
      <>
      {
        loading ? <Loader loading={loading}/> :
        <div>
          <h1 className='text-center uppercase mt-5 mb-9'>
            {subject.name} form
          </h1>
          <div className='w-full m-auto border-2 border-green-400 p-5 rounded-2xl shadow
          md:w-170'>
            <form onSubmit={submitForm}>
              <div className='flex flex-col mb-4'>
                <label htmlFor="name">Subject name:</label>
                <input 
                  type="text" 
                  name="name" 
                  id="name" 
                  value={subjectName}
                  className='border border-green-400 p-2 rounded-2xl'
                  readOnly
                />
              </div>
              <div className='flex flex-col'>
                <label htmlFor="description">Subject description:</label>
                <textarea 
                  name="description" 
                  id="description" 
                  rows="6"
                  value={description}
                  readOnly
                  className='border border-green-400 p-2 rounded-2xl'
                >
                </textarea>
              </div>
              <div className='flex flex-col mb-4 mt-9'>
                <button 
                  type="submit"
                  className='bg-green-400 rounded-2xl p-2 uppercase hover:bg-green-500'
                >
                  delete subject
                </button>
              </div>
            </form>
          </div>
        </div>
      }
      </>
    </div>
  )
}

export default DeleteSubjectForm