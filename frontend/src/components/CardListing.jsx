import React from 'react'
import Card from './Card'

const CardListing = () => {
  return (
    <div className=''>
      <div className='bg-gray-800 border-t border-green-400 text-white p-8'>
        <h1 className='text-center mt-3 font-bold text-2xl text-green-400'>
          Information Section
        </h1>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <Card 
            title={'View All Classes'}
            desc={'browse all available classes we offer!'}
            link={'classes'}
          />
          <Card 
            title={'View All Notices'}
            desc={'browse all important notices and events!'}
            link={'notices'}
          />
        </div>
      </div>
    </div>
  )
}

export default CardListing