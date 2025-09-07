import React, { useState } from 'react'
import { FaHome } from "react-icons/fa";



function Abc() {
    let [toggle, setToggle]=useState(true)
  return (
    <>
      <ul className={`bg-amber-500 w-[400px] absolute  duration-1000 ${toggle ? 'left-[0]' : 'left-[-100%]'}`}>
        <li>Home</li>
        <li>Home</li>
        <li>Home</li>
        <li>Home</li>
        <li>Home</li>
        <li>Home</li>
        <FaHome onClick={()=>setToggle(!toggle)} className='text-8xl'/>
      </ul>

    
    <FaHome onClick={()=>setToggle(!toggle)} className='text-8xl'/>
    </>
  )
}

export default Abc
