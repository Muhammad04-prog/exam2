
import React from 'react'
import logo from "../../assets/images/Frame 729.svg"
import logo1 from "../../assets/images/Category-CellPhone.png"
import logo2 from "../../assets/images/Category-Computer.png"
import logo3 from "../../assets/images/Category-SmartWatch.png"
import logo4 from "../../assets/images/Category-Camera.png"
import logo5 from "../../assets/images/Category-Headphone.png"
import logo6 from "../../assets/images/Category-Gamepad.png"


export default function Cards() {
  return (
    <>
    <img className='p-15' src={logo} alt="" />
    <div className='flex p-10 gap-5 justify-center'>
      <div className="w-50 border p-3 text-center h-45 rounded-sm">
        <img className="ml-14 mt-4" src={logo1} alt="" />
        <h2 className="text-2xl mt-4">Phones</h2>
      </div>
      <div className="w-50 border p-3 text-center h-45 rounded-sm">
        <img className="ml-14 mt-4" src={logo2} alt="" />
        <h2 className="text-2xl mt-4">Computers</h2>
      </div>
      <div className="w-50 border p-3 text-center h-45 rounded-sm">
        <img className="ml-14 mt-4" src={logo3} alt="" />
        <h2 className="text-2xl mt-4">Smart Watches</h2>
      </div>
      <div className="w-50 bg-[#DB4444] text-white border p-3 text-center h-45 rounded-sm">
        <img className="ml-14 mt-4" src={logo4} alt="" />
        <h2 className="text-2xl mt-4">Cameras</h2>
      </div>
      <div className="w-50 border p-3 text-center h-45 rounded-sm">
        <img className="ml-14 mt-4" src={logo5} alt="" />
        <h2 className="text-2xl mt-4">Headphones</h2>
      </div>
      <div className="w-50 border p-3 text-center h-45 rounded-sm">
        <img className="ml-14 mt-4" src={logo6} alt="" />
        <h2 className="text-2xl mt-4">Gamepads</h2>
      </div>
    </div>
    </>
  )
}
