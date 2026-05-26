import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {

    return <>
        <nav className='bg-blue-700 text-white px-6 py-4'>
            <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
                <h1 className='text-2xl font-bold'>E-learn</h1>
                <div className='flex gap-6'>
                    <Link to="/" className='hover:text-gray-500'>Home</Link>
                    <Link to="/about" className='hover:text-gray-500'>About</Link>
                    <Link to="/contact" className='hover:text-gray-500'>Contact</Link>
                    <Link to="/courses" className='hover:text-gray-500'>Courses</Link>
                </div>
            </div>
        </nav>

    </>
}

export default Navbar