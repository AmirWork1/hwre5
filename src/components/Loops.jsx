import React from 'react'
import { shop_ar } from '../data/shopJson'
export default function Loops() {
  return (
    <div className='container'>
       <h2>Loops</h2>
        <ul>
            {shop_ar.map(item =>{
                return(
                    <li key={item.id}>{item.name}</li>
                )
            })}

        </ul>
    
    
    
    
    
    
    </div>
  )
}
