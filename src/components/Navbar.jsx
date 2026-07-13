import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='flex justify-between items-center py-6 px-10 bg-gray-800'>
            <h2 className='font-semibold text-2xl'>Media Search</h2>
            <div className='flex gap-8  items-center'>
                <Link className='text-xl bg-gray-400 rounded px-4 py-1 text-white active:scale-95' to='/'>Search</Link>
                <Link className='text-xl bg-gray-400 rounded px-4 py-1 text-white active:scale-95' to='/collection'>Collection</Link>
            </div>
        </div>
  )
}

export default Navbar
