import React from 'react'
import image from '../assets/download (3).jpg'

const Skills = () => {
  return (
    <div id='skill' >
        
        <div className='flex justify-center pt-40'>
            <p className='text-6xl font-bold py-12 text-white'>My Skills</p>
        </div>
        <div className='flex justify-between'>
        <div className='grid grid-cols-2 gap-[30px] pt-20 ms-40'>
            <div className='h-80 w-120 border-2 bg-[#54687b] shadow-xl shadow-black  rounded-2xl'>
                <span className='text-6xl'><i class="fa-solid fa-code ms-52 mt-12 text-white"></i></span>
                <h1 className='text-3xl ms-48 mt-10 text-white font-semibold'>Fontend </h1>
                <p className='mt-6 ms-10 text-white text-2xl font-semibold'>HTML,Tailwind css,React js,Javascript</p>

            </div>

            <div className='h-80 w-120 border-2 shadow-xl bg-[#50657b] shadow-black  rounded-2xl'>
                <span className='text-6xl'><i class="fa-solid fa-server ms-50 mt-12 text-white"></i></span>
                <h1 className='text-3xl ms-46 mt-10 text-white font-semibold'>Backend</h1>
                <p className='mt-6 ms-38 text-white text-2xl font-semibold'>IP test, Server.js</p>

            </div>

            <div className='h-80 w-120 border-2 bg-[#50657b] shadow-xl shadow-black  rounded-2xl'>
                <span className='text-6xl'><i class="fa-solid fa-database ms-50 mt-8 text-white"></i></span>
                <h1 className='text-2xl ms-55 mt-6 font-semibold text-white'>SEO</h1>
                <p className='mt-2 ms-2 text-white font-semibold'></p>


            </div>
            <div className='h-80 w-120 border-2 bg-[#50657b] shadow-xl shadow-black rounded-2xl'>
                <span className='text-6xl'><i class="fa-solid fa-chrome ms-50 mt-8 text-white"></i></span>
                <h1 className='text-2xl ms-48 mt-6 font-bold text-white'>mongoDB</h1>
                <p className='mt-2 ms-2 text-white'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officia dicta deserunt quis</p>


            </div>
        </div>
        <div className='mx-40 pt-40'>
            <img className='h-90 rounded-2xl' src={image} alt="" />
        </div>
        </div>
       
    </div>
  )
}

export default Skills