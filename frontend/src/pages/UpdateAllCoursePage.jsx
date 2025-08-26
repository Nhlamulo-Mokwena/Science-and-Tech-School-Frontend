import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import Loader from '../components/Loader';
import GradeCard from '../components/GradeCard';
import { Link } from 'react-router-dom';

const UpdateAllCoursePage = () => {

  const [grades,setGrades] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get("http://localhost:8081/api/grades");
        setGrades(res.data);
      }
      catch(error){
        console.log(error)
      }
      finally{
        setLoading(false)
      }
    }

    fetchData();
  },[])

  return (
    <div className='bg-gray-900 text-white p-5'>
      <h1 className='text-center uppercase font-semibold text-[20px] mb-9 mt-7'>
        All Available Grades
      </h1>
      {
        loading ? <Loader loading={loading}/> :
        <div className='grid gap-4 md:grid-cols-3'>
          {grades.map((g) => (
            <Link 
              key={g.id}
              to={`/admin/home/update-course/${g.id}`}
            >
              <GradeCard>
                <p>{g.grade}</p>
              </GradeCard>
            </Link>
          ))}
        </div>
      }
    </div>
  )
}

export default UpdateAllCoursePage