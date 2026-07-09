import React from 'react'
import Rightcardcont from './Rightcardcont'

const Rightcard = (props) => {
  return (
    <div className='h-full w-80 rounded-4xl overflow-x-auto relative overflow-hidden'>
      <img className='h-full w-full object-cover' src={props.img} />
      <Rightcardcont tag={props.tag} number={props.number} />
    </div>
  )
}

export default Rightcard