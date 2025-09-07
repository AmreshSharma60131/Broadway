import React from 'react'

function Course() {
  return (
    <>
      <div className='py-[50px] bg-gray-50'>
        <h1 className='text-3xl mx-9 p-4 font-bold text-[#2699fb]'>Our Cources</h1>
                <div className='mx-auto md:w-[1240px]  grid md:grid-cols-4 gap-6'>
                   
                    <div className='shadow-2xl h-[300px] w-[280px] py-2 bg-white rounded-xl hover:scale-105 duration-400'>
                        <img className='w-60 m-auto py-4 rounded-3xl' src="https://broadwayinfosys.com/uploads/courses/26621747380410.webp" alt="" />
                        <p className='ms-3 py-1 font-bold text-xl'>Digital Marketing 360° Training</p>
                        <p className='ms-3 '>3 Months</p>
                    </div>


                    <div className='shadow-2xl h-[300px] w-[280px] py-2 bg-white rounded-xl hover:scale-105 duration-400'>
                        <img className='w-60 m-auto py-4 rounded-3xl' src="https://broadwayinfosys.com/uploads/courses/89431733317283.jpg" alt="" />
                        <p className='ms-3 py-1 font-bold text-xl'>MERN Stack Development Training</p>
                        <p className='ms-3 '>3 Months</p>
                    </div>


                    <div className='shadow-2xl h-[300px] w-[280px] py-2 bg-white rounded-xl hover:scale-105 duration-400'>
                        <img className='w-60 m-auto py-4 rounded-3xl' src="https://broadwayinfosys.com/uploads/courses/68281733727891.jpg" alt="" />
                        <p className='ms-3 py-1 font-bold text-xl'>Data Science & ML with Python</p>
                        <p className='ms-3'>3 Months</p>
                    </div>


                    <div className='shadow-2xl h-[300px] w-[280px] py-2 bg-white rounded-xl hover:scale-105 duration-400'>
                        <img className='w-60 m-auto py-4 rounded-3xl' src="https://broadwayinfosys.com/uploads/courses/76531733822241.jpg" alt="" />
                        <p className='ms-3 py-1 font-bold text-xl'>Web Design Training</p>
                        <p className='ms-3 '>2.5 Months</p>
                    </div>
                   
                   <div className='shadow-2xl h-[300px] w-[280px] py-2 bg-white rounded-xl hover:scale-105 duration-400'>
                        <img className='w-60 m-auto py-4 rounded-3xl' src="https://broadwayinfosys.com/uploads/courses/71031747551879.png" alt="" />
                        <p className='ms-3 py-1 font-bold text-xl'>Python with Artificial Intelligence (AI) Training</p>
                        <p className='ms-3 '>3.5 Months</p>
                    </div>

                    <div className='shadow-2xl h-[300px] w-[280px] py-2 bg-white rounded-xl hover:scale-105 duration-400'>
                        <img className='w-60 m-auto py-4 rounded-3xl' src="https://broadwayinfosys.com/uploads/courses/87991746535409.webp" alt="" />
                        <p className='ms-3 py-1 font-bold text-xl'>AI For Everyone</p>
                        <p className='ms-3 '>21 hours</p>
                    </div>

                     <div className='shadow-2xl h-[300px] w-[280px] py-2 bg-white rounded-xl hover:scale-105 duration-400'>
                        <img className='w-60 m-auto py-4 rounded-3xl' src="https://broadwayinfosys.com/uploads/courses/81711746535236.webp" alt="" />
                        <p className='ms-3 py-1 font-bold text-xl'>Prompt Engineering Training</p>
                        <p className='ms-3 '>21 hours</p>
                    </div>

                    <div className='shadow-2xl h-[300px] w-[280px] py-2 bg-white rounded-xl hover:scale-105 duration-400'>
                        <img className='w-60 m-auto py-4 rounded-3xl' src="https://broadwayinfosys.com/uploads/courses/49961747190934.jpg" alt="" />
                        <p className='ms-3 py-1 font-bold text-xl'>Advanced Cybersecurity Course</p>
                        <p className='ms-3 '>2.5 Months</p>
                    </div>
                    
                </div>

                 
            </div>
    </>
  )
}

export default Course
