import React from 'react'
import aboutImage from '../../assets/aboutImage.png'

const About = () => {
  return (
    <div className='container mx-auto flex bg-amber-500 rounded-3xl p-5 my-10 items-center justify-between'>
       <div className='m-20 flex flex-col gap-6'>
        <p className='text-3xl font-bold text-purple-900'>About <span className='border-b-4 border-blue-500'> Us</span></p>
        <p className='max-w-80 text-[24px] font-bold'>We offer premium coffee and are prepared to deliver.</p>
        <p className='text-xl max-w-85 text-[18px] text-white'>We are a business that produces and sells scrumptious drinks. Our flagship product is manufactured using a patented recipe and is sold in shops all over the world.</p>

        <button className='btn bg-amber-900 border-none rounded-4xl w-50 text-white hover:bg-amber-700 p-7 font-bold text-[20px]'> Order More</button>
       </div>
       <div className='mr-30'>
        <img src={aboutImage} alt="" />
       </div>

    </div>
  )
}

export default About