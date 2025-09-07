import React from 'react'

function Notice() {
    return (
        <>
            <div className='bg-[#2699fb] p-4'>
                <div className='max-w-[1240px] mx-auto md:flex justify-between py-[50px]'>
                    <div>
                        <h1 className='text-[40px] font-bold text-white'>Want to learn latest I.T skills?</h1>
                        <span className='text-white'>
                            Sign up to our newsletter and stay up to date.
                        </span>
                    </div>
                    <div>
                        <input type='email' placeholder='email' className='rounded mb-2 p-3 mr-2 bg-white text-gray-700 ' />
                        <button className='bg-black text-white p-3 rounded'>Get started</button>
                        <br />
                        <p className='text-white'>
                            We care bout the protection of your data. Read our <br /> <a href="#" className='text-black'>Privacy Policy</a>
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Notice
