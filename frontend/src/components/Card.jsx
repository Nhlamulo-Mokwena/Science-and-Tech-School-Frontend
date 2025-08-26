import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({title,desc,link}) => {
  return (
    <div className='bg-gray-700 mt-5 rounded-lg shadow p-4'>
      <h1 className='font-bold text-[20px] pb-3'>
        {title}
      </h1>
      <p className='pb-7'>
        {desc}
      </p>
      <Link to={`/${link}`} className='bg-green-400 p-2 pl-7 pr-7 rounded-lg'>
        Browse {link}
      </Link>
    </div>
  )
}

export default Card