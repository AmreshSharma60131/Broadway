import React from 'react'
import { ReactTyped } from "react-typed";

function Home() {
    return (
        <>
            <div className='bg-[#2699fb] w-full py-[125px]'>
                <div className='mx-auto md:w-[1240px] py-[58px] text-center font-bold'>

                    <div className=' text-xl md:text-3xl md:p-[20px] '>
                        Learn With Us
                    </div>

                    <h2 className='text-white text-5xl md:text-[60px] mt-3'>Grow With Us.</h2>

                    <div className='text-4xl md:text-[50px] flex gap-3 justify-center'>
                    
                        <ReactTyped className='text-white'
                            strings={[
                                " Learn Web Development",
                                " Learn Machine Learning ",
                                " Learn Digital Marketing ",
                            ]}
                            typeSpeed={40}
                            backSpeed={50}
                            loop={true}
                          
                        >
                           
                        </ReactTyped>

                    </div><br />
                    <button className='w-[100px] md:w-[200px] bg-black text-white py-3 rounded-2xl text-xl'>Get started</button>

                </div>

            </div>
        </>
    )
}

export default Home
