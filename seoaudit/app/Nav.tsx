"use client";
import React, { useState } from 'react'
import Link from 'next/link'

function Nav() {
const [showNav, setShowNav] = useState(false);

  const navOpen = () => { 
    setShowNav(!showNav);
  };

  return (
    <div className='flex w-full h-20 absolute top-0 items-center drop-shadow-sm justify-between'>
      <div className="navbor-box">
        <Link href="/" className="nav-bx flex basis-1/2 pl-10 font-black text-3xl">
          <img src="/SEOlogoPng.png" alt="logo" className="h-10" />
        </Link>
        <div className="nav-btn" onClick={() => navOpen()}>
          <img src="./nav-bar.svg" alt="" />
        </div>
      </div>
      <div className={`nav-bar text-sm justify-between basis-1/2 items-cente lg:flex md:flex  ${showNav ? "open" : ""}`}>
        <Link href="/about">About Us</Link>
        <Link href="/blogs">Blogs</Link>
        <Link href="/tools" className="">Tools</Link>
        {/* <div className="">PRICING</div> */}
        <div className=" bg-[#E5F4F2] rounded-full flex items-center mr-10">

          {/* <div className="px-4 ">LOGIN</div> */}
          <Link href="/run" className=" bg-[#009379] rounded-full p-2 text-white w-full text-center">GET STARTED</Link>

        </div>
      </div>

    </div>
  )
}

export default Nav