import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {

   const[text,settext]= useState('')
   //Now lets dispatch the given input after submission.inside setQuery and make Provider in main.jsx
   const dispatch= useDispatch()


   const submitHandler=(e)=>{
        e.preventDefault()
        dispatch(setQuery(text))
        settext('')
   }

  return (
    <div>
        <form className='flex bg-gray-900  gap-5 p-10' onSubmit={(e)=>{
            submitHandler(e)
        }}>
        
            <input
            value={text}
            onChange={(e)=>{
                settext(e.target.value)
                
            }}
             required
            className='border-2 w-full px-4 py-2 text-xl rounded outline-none'
            type="text" placeholder='Search Anything...' />
            <button  className='active:scale-95 cursor-pointer border-2 px-4 py-2 text-xl rounded outline-none'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar
