import React, { useEffect, useState } from 'react'

export default function Vip() {
    const[list, setList] = useState([]);
    // [] - > מערך ריק מציין שהפוקנציה של יוז אפקט תעבוד רק בהתחלה 
    useEffect(()=>{
        doApi();
    },[])
    const doApi = async() =>{
        const url = "http://fs1.co.il/bus/vip.php"
        const resp = await fetch(url);
        const data = await resp.json();
        console.log(data);
        setList(data);    
        }
    
  return (
    <div className='container'>
       <h2>Vip List</h2>
       <ul>
        {list.map(item=>{
                return (
                    <li key={item.name}>{item.name}  - {item.worth}</li>
                )

        })}

       </ul>
        </div>
  )
}


