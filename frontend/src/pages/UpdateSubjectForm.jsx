import React from 'react'
import { useState,useEffect } from 'react'
import { useParams,useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import Loader from '../components/Loader'

const UpdateSubjectForm = () => {

  const [subject,setSubject] = useState(null);
  const [loading,setLoading] = useState(true);
  const [name,setName] = useState('');
  const [description,setDescription] = useState('');

  const { id,subject_id } = useParams();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get(`http://localhost:8081/api/subject/${id}/${subject_id}`)
        setSubject(res.data);
        setName(res.data.name);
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

    const subject = {
      "id": subject_id,
      "name": name,
      "description": description
    }

    try{
      const res = await axios.put(`http://localhost:8081/api/update/subject/${id}`,
        subject
      )
      toast.success('subject is succefully updated!');
      navigate(`/admin/home/update-course/${id}`);

    }
    catch(error){
      toast.error("failed updatig subject!")
      console.log(error)
    }
  }

  return (
    <div className='bg-gray-900 text-white p-5'>
      {
        loading ? <Loader loading={loading}/> :
        <div>
          <h1 className='text-center uppercase font-semibold mt-7 mb-9'>
            Update {subject.name} Form
          </h1>
          <div className='w-full m-auto border-2 border-green-400 p-5 md:w-170'>
            <form onSubmit={submitForm}>
              <div className='flex flex-col mb-4'>
                <label htmlFor="name">Subject name:</label>
                <input 
                  type="text" 
                  name="" 
                  id="" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className='p-2 rounded-2xl border border-green-400'
                  required
                />
              </div>
              <div className='flex flex-col mb-4'>
                <label htmlFor="description">Subject description:</label>
                <textarea 
                  name="description" 
                  id="description"
                  rows={6}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className='p-2 rounded-2xl border border-green-400'
                  required
                >
                </textarea>
              </div>
              <div className='flex flex-col mb-4'>
                <button 
                  type="submit"
                  className='bg-green-400 rounded-2xl mt-7 mb-4 p-2 hover:bg-green-500 uppercase'
                >
                  Update Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  )
}

export default UpdateSubjectForm