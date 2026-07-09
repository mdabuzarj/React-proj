import React from 'react'
import Rightcard from './Rightcard'

const Rightcont = (props) => {
  return (
    <div className='h-full flex flex-nowrap gap-10 overflow-x-auto shrink-0 rounded-4xl w-2/3 bg-blue-900'>
      {props.users.map((elem, index) => (
        <Rightcard img={elem.img} tag={elem.tag} number={index + 1} key={index} />
      ))}
    </div>
  )
}

export default Rightcont