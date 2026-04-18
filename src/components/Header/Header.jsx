import React from 'react'
import logo from "../../assets/images/Group 1116606595 (4).png"
import logo1 from "../../assets/images/Frame 552.png"
import logo2 from "../../assets/images/Frame 563.png"
import logo3 from "../../assets/images/hero_endframe__cvklg0xk3w6e_large 2 (1).png"

export default function Header() {
  return (
    <>
    <header className='flex items-center justify-between p-3'>
        <div>
        <img src={logo} />
        </div>
        <div className='flex gap-10'>
            <p className='hover:underline'>Home</p>
            <p className='hover:underline'>Contact</p>
            <p className='hover:underline'>About</p>
            <p className='hover:underline'>Sign Up</p>
        </div>
        <div className='flex items-center gap-10'>
            <input className='bg-[#F5F5F5] p-2 rounded-lg' type="text" placeholder='What are you looking for?'/>
            <img src={logo1}/>
        </div>
    </header>
        <div className='flex p-15 justify-around'>
            <div className='space-y-4'>
                <p>Woman’s Fashion</p>
                <p>Men’s Fashion</p>
                <p>Electronics</p>
                <p>Home & Lifestyle</p>
                <p>Medicine</p>
                <p>Sports & Outdoor</p>
                <p>Baby’s & Toys</p>
                <p>Groceries & Pets</p>
                <p>Health & Beauty</p>
            </div>
            <div className='flex'>
                <div className='bg-[#000000] w-223 h-86 text-white p-18 space-y-2'>
                    <img src={logo2} />
                    <h1 className='text-[40px] w-50'>Up to 10 % off Voucher</h1>
                    <p className='underline'>Shop Now</p>
                </div>
                <div className='absolute right-30'>
                    <img src={logo3}/>
                </div>
            </div>
        </div>
    </>
  )
}
