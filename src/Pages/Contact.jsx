import React from 'react'

const Contact = () => {
  return (
    <div id='contact' className='flex justify-center space-x-40 p-60 pt-80'>
        <div className='pt-40'>
        <div>
            <h1 className='text-6xl font-semibold text-white '>Contact Me </h1>
            <h2 className='text-3xl font-bold text-orange-500'> Feel Free To Reach Out !</h2>
        </div>
        <div className='pt-10'>
            <a target='blank' href="https://www.facebook.com/singdha.acharia"><i class="fa-brands fa-facebook text-3xl text-white px-10"></i></a>
            
            <a target='blank' href="https://www.instagram.com/munniaa_78?igsh=MTdpd2VnMzV6eHJlNw==&utm_source=ig_contact_invite"><i class="fa-brands fa-instagram text-3xl text-white px-10"></i></a>
            
            <a terget='blank' href="singdhaacharia@gmail.com"><i class="fa-solid fa-at text-3xl text-white px-10"></i></a>
           
            <a terget='blank' href="https://github.com/account"><i class="fa-brands fa-github text-3xl text-white px-5 "></i></a>
            
        </div>
        </div>
        
        <div className=' h-120 w-100 border-2 rounded-2xl bg-[#3db4b2]'>
            <h1 className='text-3xl font-bold mx-30 pt-5 text-orange-500'>Get Touch</h1>
            <div className='pt-15 mx-10'>
                <input type="text" name="" placeholder='Your Name' className='border-2 rounded-2xl w-60 h-10 bg-gray-300' />
            </div>
            <div className='pt-5 mx-10'>
                <input type="text" placeholder='Gmail' className='w-70 border-2 rounded-2xl h-10 bg-gray-300' />
            </div>
            <div className='pt-5 mx-10'>
                <input type="text" placeholder='Message' className='w-60 h-30 border-2 rounded-2xl bg-gray-300' />
            </div>

            <div className='mx-35 pt-10'>
                <button className='border-2 rounded-full bg-amber-500 px-4 py-2'>Submit <i class="fa-solid fa-arrow-right"></i></button>
                {/* <button className='border-2 rounded-full bg-amber-500 px-4 py-2 '>Submit <i class="fa-solid fa-arrow-right"></i></button> */}
            </div>

        </div>
    </div>
  )
}

export default Contact