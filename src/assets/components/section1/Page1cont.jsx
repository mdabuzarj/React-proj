import React from 'react'
import Leftcont from './Leftcont'
import Rightcont from './Rightcont'


const Page1cont = (props) => {
 
  return (
    <div className='px-18 py-10 flex items-center gap-10 h-[90vh]    '>
      <Leftcont />
      <Rightcont  users= {props.users} />
    </div>
  )
}

export default Page1cont
