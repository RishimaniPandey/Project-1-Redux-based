import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'

const CollectionCard = ({item}) => {

    const dispatch = useDispatch()

    const removeFromCollection = (item)=> {
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }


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
          removeFromCollection(item)
        }}
        className='bg-indigo-600 text-white absolute bottom-0 right-0  rounded cursor-pointer active:scale-95 px-3 py-1 font-medium'>
          Remove</button>
        </div>
    </div>
  )
}

export default CollectionCard
