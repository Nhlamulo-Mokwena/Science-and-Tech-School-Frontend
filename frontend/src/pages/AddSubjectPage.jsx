import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../components/Loader'
import GradeCard from '../components/GradeCard';
import { Link } from 'react-router-dom';

const AddSubjectPage = () => {

  const [grades,setGrades] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
        try{
          const res = await axios.get("http://localhost:8081/api/grades");
          setGrades(res.data)
        }
        catch(error){
          console.log('error fetching data!')
        }
        finally{
          setLoading(false);
        }
    }
    fetchData();
  },[])
  
  return (
    <div className='bg-gray-900 text-white pb-50'>
      <h1 className='pt-7 text-center font-semibold text-[19px] mb-7'>
        Add Subject to grades
      </h1>
      {
        loading ? 
        <Loader loading={loading}/> :
        <div className='grid gap-5 m-5 md:grid-cols-3'>
          {grades.map((g) => (
            <Link className='uppercase' to={`/admin/home/add-subjects/${g.id}`}>
            <GradeCard key={g.id}>
              {g.grade}
            </GradeCard>
            </Link>
          ))}
        </div>
      }
    </div>
  )
}

export default AddSubjectPage