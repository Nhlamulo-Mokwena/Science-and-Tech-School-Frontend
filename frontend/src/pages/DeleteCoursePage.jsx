import React from 'react'
import { useEffect,useState } from 'react'
import axios from 'axios'
import Loader from '../components/Loader'
import GradeCard from '../components/GradeCard'
import { Link } from 'react-router-dom'

const DeleteCoursePage = () => {

  const [grades,setGrades] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get("http://localhost:8081/api/grades");
        setGrades(res.data)
      }
      catch(error){
        console.log(error,"error fetching data!");
      }
      finally{
        setLoading(false);
      }
    }

    fetchData();
  },[])

  return (
    <div className='bg-gray-900 text-white p-5'>
      <h1 className='text-center uppercase mt-5 mb-9'>
        All available grades
      </h1>
      <>
      {
      loading ? <Loader loading={loading}/> 
      :
       <div className='grid gap-4 md:grid-cols-3'>
        {grades.map((g) => (
          <Link to={`/admin/home/delete-course/${g.id}`}>
            <GradeCard key={g.id}>
              <p>{g.grade}</p>
            </GradeCard>
          </Link>
        ))}
       </div>
      }
      </>
    </div>
  )
}

export default DeleteCoursePage