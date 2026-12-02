import React, { useState } from 'react'
import { postMovie } from '../../redux/slices/movieSlice'
import { useDispatch } from 'react-redux'

const AddMovie = () => {
    const dispatch= useDispatch()
    const [title,setTitle]=useState()
    const [description,setDescription]=useState()
    // const [rating,setRating]=useState()
    // const [img_URL,setImg_URL]=useState()
  return (
    <div>
        <input type="text" onChange={(event)=>{setTitle(event.target.value)}}/>
        <input type="text" onChange={(event)=>{setDescription(event.target.value)}}/>
        <button onClick={()=>dispatch(postMovie({title,description}))}>Create</button>
    </div>
  )
}

export default AddMovie