import React, { useRef, useState } from 'react'

export default function Valuse() {
    const [color,setColor] = useState("red")
    const inputRef = useRef()
    const selectRef = useRef()
    const[pic,setPic] = useState("pic1.jpg")
  return (
    <div  className='container'>Valuse

    <h2 style= {{background:color}}>Enter you color : {color }</h2>
    <input onInput={()=>{
        const input_val = inputRef.current.value ;
        setColor(input_val)
    }}
     ref={inputRef} type="text" />
     <h3 style= {{color:color}}>Coos image {pic}</h3>
        <select onChange={()=>{
            const select_val = selectRef.current.value
            setPic(select_val)
        }}
        ref={selectRef}>
        <option value="pic1.jpg">Crash bandicoot</option>
        <option value="image2.jpg">Mario</option>
        <option value="pic3.jpg">Yushi</option>
        <option value="pic8.jpg">Amona liza</option>
      </select>
      <br />
        <img src={`/images/${pic}`} width={200} />
    </div>
  )
}
