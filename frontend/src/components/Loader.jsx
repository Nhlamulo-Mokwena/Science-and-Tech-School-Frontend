import React from 'react'
import { ClipLoader } from 'react-spinners'

const Loader = ({loading}) => {
  const style = {
    display: 'block',
    margin: '100px auto'
  }
  return (
    <div>
      <ClipLoader
        loading={loading}
        cssOverride={style}
        color='green'
        size={150}
        />
    </div>
  )
}

export default Loader