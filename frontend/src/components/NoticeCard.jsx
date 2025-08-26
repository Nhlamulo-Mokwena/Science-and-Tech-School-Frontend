import React from 'react'

const NoticeCard = ({children}) => {
  return (
    <div className='bg-gray-800 shadow rounded-2xl p-5'> 
      {children}
    </div>
  )
}

export default NoticeCard