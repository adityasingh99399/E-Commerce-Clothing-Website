import axios from 'axios';
import React, { useState } from 'react'
import { toast } from 'react-toastify';
export const Login = ({settoken}) => {
    
    const backendUrl=import.meta.env.VITE_BACKEND_URL
     console.log("backendurl",backendUrl)
    const [email, setemail] = useState("");
    const [password, setPassword] = useState("")
    const onSubmitHandler=async (e)=>{
      
try {
    e.preventDefault();
    console.log(backendUrl)

    const response=await axios.post(backendUrl+"/api/user/admin",{email,password})

    if(response.data.success){
        settoken(response.data.token)

    }
    else{
        toast.error(response.data.message)
    }
    console.log("",response)
    
} catch (error) {
    console.log("Error Occured"+error.message)
    
}
    }

  return (
    <div className=' h-screen w-full flex justify-center items-center  '>
        <div className='flex flex-col items-start w-[350px] h-[330px] p-7 shadow-md rounded-2xl'>
            <div>
            <div className='text-2xl font-semibold pb-3'>
                Admin Pannel
            </div>

            </div>
            <form onSubmit={onSubmitHandler} action="" className='flex flex-col gap-3 items-start w-full'>
                <div className='text-gray-600 text-[15px]'>
                    Email Address
                </div>
                <input onChange={(e)=>{
                    setemail(e.target.value)
                }} type="email" name="email" placeholder='email@gmail.com' className='p-2 border-[1px] rounded-[8px] border-gray-200 w-full ' id=""  required/>
                <div className='text-gray-600 text-[15px]'>
                    Password
                </div>
                <input onChange={
                    (e)=>{
                        setPassword(e.target.value)
                    }
                } type="password" name="password" placeholder='Enter your password' id=""  className='p-2 border-[1px] rounded-[8px] border-gray-200 w-full' required/>
                <button type="submit" className='w-full bg-black text-white mt-3 py-2 rounded-[8px] active:bg-gray-800'>Login</button>
            </form>
        </div>

    </div>
  )
}
