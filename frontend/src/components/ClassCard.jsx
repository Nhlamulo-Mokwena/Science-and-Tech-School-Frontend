import React from 'react'
import grade1 from '../assets/images/grade_1_2.jpeg'
import { Link } from 'react-router-dom'

const ClassCard = ({image,name,id}) => {
  return (
    <div className='p-5 bg-gray-700 m-4 rounded-2xl'>
      <h1 className='text-center pb-5 font-semibold text-[18px]'>{name}</h1>
      <img src={image} alt="image" className='rounded-2xl mb-5'/>
      <div className='grid gap-2 text-center font-semibold'>
        <Link to={`/classes/register/${id}`} 
          className='bg-green-400 p-2 rounded-2xl hover:bg-green-500'
        >
          Register
        </Link>
        <Link to={`/classes/info/${id}`} 
          className='bg-blue-400 p-2 rounded-2xl hover:bg-blue-500'
        >
          More info
        </Link>
      </div>
    </div>
  )
}

export default ClassCard