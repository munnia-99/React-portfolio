import React from 'react';
import image from '../assets/about.png'

const About = () => {
  return (
    <div id='about' className='flex flex-col items-center space-y-10 pt-15 '>
      <h2 className='text-6xl font-semibold py-10 text-white'>About Me</h2>

      <div className='flex justify-center items-center h-100 w-300 space-x-15 bg-[#1d3f64] shadow-xl shadow-black  rounded-2xl'>
        <img className=' h-80 border-2 rounded-2xl' src={image} alt="" />
        <p className='text-2xl font-bold text-black px-2'>Hi, I am  Singdha Acharjo . I am full stack developer. <br /> Lorem, ipsum dolor sit amet consectetur adipisicing <br /> elit.  Soluta
          voluptatum  doloribus enim voluptate  co <br /> mmodi fugit sed fugiat vitae,
          dolores repellat reicien <br /> dis perferendis tempora delectus,
          mollitia  sunt rerum <br />  officiis numquam culpa.Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit.</p>

      </div>
    </div>
  )
}

export default About