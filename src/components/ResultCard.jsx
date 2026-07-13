import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection , addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({item}) => {
  const dispatch= useDispatch()

  const addToCollection = (item) =>{
        dispatch(addCollection(item))
        dispatch(addedToast())

  }


//Now lets download react router dom and lets wrap it with BrowserRouter

  return (
    <div className='w-[15vw] relative h-80 bg-white rounded'>
     <a target='_blank' className='h-full' href={item.url}>
         {item.type=='photo'? <img className='h-full w-full object-cover object-center' src={item.src} alt="" />:''}
       {item.type=='video'?<video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video>:''}
      </a>
       <div id='bottom' className= ' flex justify-between gap-3 items-center w-full px-4 py-6  text-white absolute bottom-0 '>
        <h2 className=' font-semibold text-lg  h-14  absolute top-0 overflow-hidden capitalize'>
        {item.title}
        </h2>
        <button
        onClick={()=>{
          addToCollection(item)
        }}
        className='bg-indigo-600 text-white absolute bottom-0 right-0  rounded cursor-pointer active:scale-95 px-3 py-1 font-medium'>
          Save</button>
        </div>
    </div>
  )
}

export default ResultCard
