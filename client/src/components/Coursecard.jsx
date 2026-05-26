import React from 'react'

const Coursecard = ({title,price,image}) => {

  return <>
  <div className='bg-gray-200 rounded-xl shadow-lg'>
    <img 
    src={image}
    alt='img'
    />
    <div className='p-5' >
        <h2 className='text-xl font-bold'>{title}</h2>
        <p>₹ {price}</p>
    </div>
  </div>
  
  
  
  </>
}

export default Coursecard