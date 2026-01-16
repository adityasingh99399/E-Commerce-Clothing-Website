import React from 'react'
import { assets } from '../assets/admin_assets/assets'

import { NavLink } from 'react-router-dom'
function Sidebar() {
  return (
    
        <div className='w-[100%] h-screen  border-r-[1px] border-gray-100 '>
            <div className=' flex flex-col gap-3 pt-5 items-end text-gray-500'>
                <NavLink className={({isActive})=>
                    `flex items-center justify-start gap-5 p-1   hover:bg-pink-100 ${isActive?"bg-pink-100 border-pink-200":""} w-[min(80%,500px)] border-[1px] border-gray-100 border-r-0`
                } to="/add">
                    <img src={assets.add_icon} alt=""  className='w-5 h-5'/>
                    <p className='hidden sm:block'>Add Items</p>

                </NavLink>
                <NavLink className={({isActive})=>
                    `flex items-center  p-1   justify-start gap-5 hover:bg-pink-100 ${isActive?"bg-pink-100 border-pink-200":""} w-[min(80%,500px)] border-[1px] border-gray-100 border-r-0`
                } to="/list">
                    <img src={assets.order_icon} alt=""  className='w-5 h-5'/>
                    <p className=' hidden sm:block'>List Items</p>

                </NavLink>
                <NavLink className={({isActive})=>
                    `flex items-center  p-1  border-[1px] border-gray-100 border-r-0 justify-start gap-5 hover:bg-pink-100 ${isActive?"bg-pink-100 border-pink-200":""} w-[min(80%,500px)]`
                } to="/orders">
                    <img src={assets.order_icon} alt=""  className='w-5 h-5'/>
                    <p className=' hidden sm:block'>Orders</p>

                </NavLink>

            </div>

        </div>
    
  )
}

export default Sidebar