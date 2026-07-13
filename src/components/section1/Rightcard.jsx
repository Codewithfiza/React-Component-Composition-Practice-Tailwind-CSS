import React from 'react'
import RightCardContent from './RightCardContent'

const Rightcard = (props) => {
  return (
    <div className='h-full shrink-0 overflow-hidden relative w-60 bg-red-500 rounded-4xl'>
        <img  className="h-full w-full object-cover" src={props.img}/>
       <RightCardContent id={props.id} tag={props.tag}/>
    </div>
  )
}

export default Rightcard