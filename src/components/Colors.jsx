import React  from 'react'

export default function Colors({ changeColor }) {
    // const [btnColor,serBtnColor]= useState("white")
  return (
    <div>Colors
    <button onClick={()=>changeColor("red")} >אדום</button>
    <button onClick={()=>changeColor("blue")}>כחול</button>
    <button onClick={()=>changeColor("green")}>ירוק</button>
    </div>
  )
}
