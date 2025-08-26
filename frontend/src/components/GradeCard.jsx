import React from 'react'

const GradeCard = ({children}) => {
  return (
    <div className='bg-gray-800 text-white shadow rounded-2xl mb-5 p-5 h-35 flex justify-center items-center'>
      {children}
    </div>
  )
}

export default GradeCard