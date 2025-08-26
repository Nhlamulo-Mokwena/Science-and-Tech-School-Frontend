import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import Loader from '../components/Loader'

const CourseInfoPage = () => {

  const [grade,setGrade] = useState([]);
  const [loading,setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get(`http://localhost:8081/api/grade/${id}`);
        setGrade(res.data);
      }
      catch(error){
        console.log('error fetching data!');
      }
      finally{
        setLoading(false)
      }
    }

    fetchData();
  },[])

  return (
    <div className='bg-gray-900 text-white p-5'>
      <>
        {
          loading ? 
          <Loader loading={loading}/>  :
          <div>
            <h1 className='uppercase text-center font-bold text-[20px] mb-9 mt-5'>
            {grade.category}
            </h1>
            <div className='grid gap-5 md:grid-cols-2'>
              <main className='bg-gray-800 shadow p-5 rounded-2xl text-[18px]'>
                <div>
                  <img src={grade.image} alt={grade.imageName} className='rounded-2xl mb-5' />
                </div>
                <div className='flex flex-col space-y-4 font-semibold'>
                  <h1>Grade: {grade.grade}</h1>
                  <h1>Category: {grade.category}</h1>
                  <p>Assessments: {grade.assessment}</p>
                  <p>Projects: {grade.projects}</p>
                </div>
              </main>
              <aside className='bg-gray-800 shadow p-5 rounded-2xl text-green-400'>
                <h1 className='font-bold text-2xl text-center mb-8 mt-5 uppercase'>Courses</h1>
                <ul className='flex flex-col space-y-3'>
                  {
                    grade.subjectList.map((s) => (
                      <li 
                        className='bg-gray-600 text-white rounded-2xl shadow p-5 
                        flex flex-col space-y-3 font-semibold' 
                        key={s.id}
                      >
                        <p>Name: {s.name}</p>
                        <p>Description: {s.description}</p>
                      </li>
                    ))
                  }
                </ul>
              </aside>
            </div>
          </div>
        }
      </>
    </div>
  )
}

export default CourseInfoPage