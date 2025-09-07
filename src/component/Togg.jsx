import React, { useState } from 'react'
import { FaHome } from "react-icons/fa";

function Togg() {
    let [toggle, setToggle]=useState(false)
  
  return (
    <>
    
    <div onClick={()=>setToggle(!toggle)} className={`dark fixed duration-[3000ms]  ${toggle ? 'left-[-100%]' : 'left-[0]'}`}>
      
    </div>
  
   </>
  )
}

export default Togg
