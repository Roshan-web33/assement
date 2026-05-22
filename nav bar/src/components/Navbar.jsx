import React, { useState } from 'react'

const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false)
  return (
    <>
        <header className=''>
                <nav className='bg-green-700 flex lg:bg-white   justify-between p-5 text-white'>
                    <h1 className='text-xl lg:text-green-700 '>LOGO</h1>

                    <div onClick={()=>{setShowMenu(!showMenu)}}  id='hambruger'  className='text-xl w-10 h-10 bg-green-400 flex justify-center items-center rounded-xl md:hidden '><i class="ri-menu-line"></i></div>
                    <div onClick={()=>{setShowMenu(!showMenu)}}  className=' absolute z-10  md:hidden text-3xl top-20'><i class="ri-close-line"></i></div>

                    <div id='menu' className={`${showMenu ? "block" : "hidden"} lg:text-green-700  md:flex lg:gap-0 md:flex-row lg:justify-center lg:gap-5 md:justify-around md:top-17 md:h-15   md:items-start   absolute -z-10 w-full h-full  right-0 flex flex-col items-center gap-10  justify-center  bg-green-700 lg:w-[70%] lg:h-0 lg:top-2.5 text-white-700 lg:z-10`}>
                        <ul className='flex gap-7 flex-col md:flex-row lg:mt-2 lg:ml-80 lg:gap-5 md:gap-25 text-md text-center'>
                            <li><a href="#">Home</a></li>
                            <li><a href="#">How it works</a></li>
                            <li><a href="#">Features</a></li>
                            <li><a href="#">Pricing</a></li>
                        </ul>

                        <button className='bg-white lg:bg-green-700 lg:text-white text-green-700 p-3  rounded-2xl '>Create Account</button>
                    </div>
                </nav>

        </header>    
    </>
  )
}

export default Navbar
