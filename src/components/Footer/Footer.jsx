import React from 'react'
import logo1 from "../../assets/images/Frame 741.png"

export default function Footer() {
  return (
    <div>
      <div className='w-full mt-[150px] bg-[#000000] py-[50px] px-[50px] text-white  flex justify-evenly' >

        <div>
            <h1 className='text-[24px] font-bold mt-[10px]'>Exclusive</h1>
            <h3 className='text-[20px] mt-[10px]'>Exclusive</h3>
            <p className='mt-[10px]'>Get 10% off your first order</p>
            <button className='w-[217px] h-[40px] p-[4px] border-[1px] mt-[20px] border-solid border-[#FAFAFA]'>Enter your email</button>
        </div>
         <div>
            <h1 className='text-[24px] mt-[10px]'>Support</h1>
            <h3 className='w-[175px] text-[20px] mt-[10px]'>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</h3>
            <p className='mt-[10px]'>exclusive@gmail.com</p>
             <p className='mt-[10px]'>+88015-88888-9999</p>   
        </div>
         <div>
            <h1 className='text-[24px] mt-[10px]'>Account</h1>
            <h3 className='w-[175px] text-[20px] mt-[10px]'>My Account</h3>
            <p className='mt-[10px]'>Cart</p>
            <p className='mt-[10px]'>Wishlist</p>
             <p className='mt-[10px]'>Shop</p>   
        </div>
         <div>
            <h1 className='text-[24px] mt-[10px]'>Quick Link</h1>
            <h3 className='w-[175px] text-[20px] mt-[10px]'>Privacy Policy</h3>
            <p className='mt-[10px]'>Terms Of Use</p>
             <p className='mt-[10px]'>Contact</p>   
        </div>
         <div>
            <h1 className='text-[24px] mt-[10px]'>Account</h1>
            <img className='mt-[10px]' src={logo1} alt="" />  
        </div>
      </div>
    </div>
  )
}