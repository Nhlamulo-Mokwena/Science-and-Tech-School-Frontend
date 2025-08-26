import React from 'react'
import ClassCard from '../components/ClassCard'
import axios from 'axios'
import { useState,useEffect } from 'react'
import Loader from '../components/Loader'

const ClassesPage = () => {

  const[grades,setGrades] = useState([]);
  const[loading,setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get("http://localhost:8081/api/grades");
        setGrades(res.data)
      }
      catch(error){
        console.log("error fetching data!")
      }
      finally{
        setLoading(false)
      }
    }

    fetchData();
  },[])

  return (
    <div className='bg-gray-900 text-white'>
      <h1 className='text-center pt-7 pb-7 font-semibold text-[20px]'>View All Classes</h1>
      <>
        {
          loading ? <Loader loading={loading}/> 
          : 
          <div className='grid gap-4 md:grid-cols-3'>
            {
              grades.map((g,index) => (
                <ClassCard id={g.id} image={g.image} name={g.grade} key={index}/>
              ))
            }
          </div>
        }
      </>
    </div>
  )
}

export default ClassesPage