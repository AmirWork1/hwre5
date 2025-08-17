import React, { useEffect, useState } from 'react'

export default function LifeCycle() {
    const[index,setIndex] = useState(0);
    const color_ar = ["gery","red","orenge","blue","pink"]

    useEffect(()=>{
        console.log("comp mount/update")
    },[index])

    const onNext = () =>{
        setIndex((index+1)%5)
    }



    return (
    <div className='container'>
        <h2 style={{color:color_ar[index]}}>Color fun:
        {index}</h2>
        <button onClick={onNext} >Next</button>
    
    
    
    </div>
  )
}
