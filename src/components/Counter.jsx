import React, { useState } from 'react'

export default function Counter() {
    const [counter, setCounter] = useState(2); 
    const onAdd = () =>{
        setCounter(counter+1) 
        if (counter+1 >5)
            setCounter(0);
    }
  return (
    <div className='container'>
        <h2>Counter : {counter}</h2>
        <button onClick={onAdd} >add 1  </button>
        <button onClick={()=>{
            setCounter(counter> 0 ? counter -1 : 5)
        }} >Menus  </button>
        </div>
  )
}
