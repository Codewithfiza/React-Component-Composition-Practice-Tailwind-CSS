import React from 'react'
import Rightcard from './Rightcard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full overflow-x-auto rounded-4xl w-2/3 p-6 flex flex-nowrap gap-8'>
     {props.users.map(function(elem, idx){
      return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
     })}

        
    </div>
  )
}

export default RightContent