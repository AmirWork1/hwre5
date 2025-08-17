import React from 'react'

export default function ChildrenConp({children,txt}) {
  return (
    <div className='container col-6 border p-2' >
    
    
    {children} -- {txt}
    
    </div>
  )
}
