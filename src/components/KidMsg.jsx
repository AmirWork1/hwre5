import React from 'react'

export default function KidMsg({txt,toggleMsgShow}) {
  return (
    <div className='bg-info p-2 col-6'>
    
  
   <button onClick={()=>{
    toggleMsgShow();
   }} className='bg-danger float-end'>X</button>
    <h4> {txt}</h4>
    </div>
  )
}
