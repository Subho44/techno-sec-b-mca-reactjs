import React from 'react'
import courses from '../data/courses'
import Coursecard from '../components/Coursecard'

const Home = () => {

  return <>
  <div className='max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-5'>
    {courses.map(x=>(
   <Coursecard 
    image={x.image}
    title={x.title}
    price={x.price}
   
   
   />

    ))}
  </div>
  
  
  </>
}

export default Home