import React, { useState } from 'react'
import { IoIosMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";

function Header() {
    const [toggle, setToggle] = useState(false)

    return (
        <>
            <div className='bg-[#2699fb] p-5'>
                <div className='mx-auto w-[1240px] py-[17px] flex justify-between items-center'>

                    <div className='text-3xl font-bold'>
                        <img className=' shadow-l' src="https://broadwayinfosys.com/uploads/logo/1705900306_15549.svg" alt="" />
                    </div>

                    {
                        toggle ?
                            <IoMdClose onClick={() => setToggle(!toggle)} className=' text-white text-2xl md:hidden block' />
                            :
                            <IoIosMenu onClick={() => setToggle(!toggle)} className=' text-white text-2xl md:hidden block' />
                    }
                    <ul className='flex text-white gap-10'>
                        <li>Home</li>
                        <li>Company</li>
                        <li>Resources</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>

                    <ul className={`duration-500 w-full text-white  md:hidden bg-black absolute top-[110px] left-[-100%]
                        ${toggle ? 'left-[0]' : 'left-[-100%]'}
                        `}>

                        <li className='p-5'>Home</li>
                        <li className='p-5'>Company</li>
                        <li className='p-5'>Resources</li>
                        <li className='p-5'>About</li>
                        <li className='p-5'>Contact</li>
                    </ul>

                </div>
            </div>
        </>
    )
}

export default Header
