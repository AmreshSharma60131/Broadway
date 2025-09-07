import React from 'react'

function Laptop() {
    return (
        <>
            <div className=' max-w-[1240px] mx-auto my-1 place-items-center md:grid grid-cols-2'>
                <div className='col-span-1 w-[80%]'>
                    <img src="https://awesomeanalytics.in/wp-content/uploads/2023/05/Learning-Excel-04.png" alt='' />
                </div>
                <div className='col-span-1 flex flex-col justify-center'>
                    <h1 className='text-2xl font-bold my-2 text-[#00df9a]'>LEARN FROM EXPERTS</h1>
                    <p className='my-2'>
                        Lorem ipsum dolor sit amet consectetur adipiscing elit. Voluptatum molestiae delectus culpa
                        hic assumenda, voluptate reprehenderit doloremque autem cum ullam sequi perspiciatis.
                        Doloribus quo velit, eveniet cum deserunt fuga?
                    </p>
                    <button className='w-[20%] md:w-[30%] bg-black text-white p-3 rounded'>Get started</button>
                </div>
            </div>
        </>
    )
}

export default Laptop
