import React from 'react'
import LeftContent from './LeftContent' 
import RightContent from "./RightContent"

const Page1Content = (props) => {
  return (
    <div className='py-15 flex gap-10 justify-baseline items-center px-18 h-[90vh] '>
        <LeftContent/>
        <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Content