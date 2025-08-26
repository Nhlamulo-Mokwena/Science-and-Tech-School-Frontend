import React from 'react'
import { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Loader from '../components/Loader'
import GradeCard from '../components/GradeCard'

const UpdateAllSubjectPage = () => {

  const [grade,setGrade] = useState(null);
  const [loading,setLoading] = useState(true);
  
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get(`http://localhost:8081/api/grade/${id}`);
        setGrade(res.data);
      }catch(error){
        console.log(error);
      }finally{
        setLoading(false);
      }
    }
    
    fetchData();

  },[])
  return (
    <div className='bg-gray-900 text-white p-5'>
      {
        loading ? <Loader loading={loading}/> :
        <div>
          <h1 className='text-center uppercase font-semibold mt-7 mb-9'>
            All Subject for {grade.grade}
          </h1>
          <div className='grid gap-4 md:grid-cols-3 mb-15'>
            {grade.subjectList.map((s) => (
              <Link 
                key={s.id}
                to={`/admin/home/update-course/${id}/${s.id}`}
              >
                <GradeCard>
                  <p>{s.name}</p>
                </GradeCard>
              </Link>
            ))}
          </div>
        </div>
      }
    </div>
  )
}

export default UpdateAllSubjectPage