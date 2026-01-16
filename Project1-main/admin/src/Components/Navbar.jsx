import React from 'react'
import { assets } from '../assets/admin_assets/assets'

function Navbar({settoken}) {
  return (
    <div className='flex justify-around items-center py-5'>
        <img src={assets.logo} alt="" className='w-[max(10%,100px)]' />
        <button onClick={()=>{settoken("")}} className='bg-gray-800 text-white w-[100px] py-1 rounded-2xl active:bg-amber-400 active:text-red-500'>Logout</button>
    </div>
  )
}

export default Navbar