import React from "react";
import image from "../assets/Me.jpg";



const Home = () => {
  return (
    <div id="home" className=' w-full flex justify-center gap-20 items-start p-8 md:p-20 '>

        <div className='md:w-2/4 md:pt-60'>
        <h1 className='text-3xl md:text-5xl font-semibold flex text-orange-500'>Hello. I am <br />Singdha Acharia</h1>
        <p className='text-sm md:text-3xl mt-5 text-white'>I am a front-end developer skilled in HTML, <br /> CSS, Tailwind CSS, and React, focused on <br /> building  clean and responsive websites. </p>
        <button className='border-2 rounded-full text-black bg-[#537aa4] shadow-xl shadow-black font-semibold mt-5 md:mt-10 duration-300 py-4 px-2 md:py-4 md:px-4'>Contect me</button>
        </div>
        <div className="pt-50"> 
            <img className="border-2 rounded-full h-120" src={image} alt="" />

        </div>
        
    </div>
  )
}

export default Home;