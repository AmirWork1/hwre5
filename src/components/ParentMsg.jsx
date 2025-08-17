import React, { useState } from 'react'
import KidMsg from './KidMsg'

export default function ParentMsg() {
    const[showMsg,setShowMsg] = useState(true);

    const toggleMsgShow = () =>{
        setShowMsg(!showMsg)
    }

  return (
    <div className='container'>
        <h2 onClick={toggleMsgShow
        } >  Parent comp</h2>
      {showMsg &&  <KidMsg toggleMsgShow={toggleMsgShow} txt={"new message 11"}/>}
      </div>
  )

}