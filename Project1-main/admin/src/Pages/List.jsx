import React, { useEffect, useState } from 'react'
import { backendUrl } from '../App';
import axios from 'axios';
import { toast } from 'react-toastify';

function List({token}) {
  const [list, setlist] = useState([]);
  const fetchList=async ()=>{
   try {
     const respone=await axios.get(backendUrl+'/api/product/list')
     if(respone.data.success){
       setlist(respone.data.products);
     }
     else{
       toast.error(respone.data.message)
     }
 
   } catch (error) {
    console.log(error)
    toast.error(error.message)
    
   }
  }
  const removeProduct=async (id)=>{
   try {
     const response = await axios.post(backendUrl+'/api/product/remove',{id},{headers:{token}})
     if(response.data.success){
       toast.success(response.data.message)
       await fetchList()
     }
     else{
       toast.error(response.data.error);


     }
   } catch (error) {
    console.log(error);
    
   }
  }
  useEffect(()=>{
    fetchList()
  },[])
  useEffect(()=>{
   console.log("list",list)
  },[list])
  return (
    <div>
      <p>Product List</p>
      <div className='flex flex-col gap-2'>
        <div className='grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center px-2 py-2 bg-gray-200 font-medium text-[14px]'>
          <div>Images</div>
          <div>Name</div>
          <div>Category</div>
          <div>Price</div>
          <div className='text-center'>Action</div>
        </div>

        {
          list.map((item,index)=>{
            return(
              < div ket={index }  className='grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center border-[1px] border-gray-200 p-2'>
                <img src={item.image[0]} alt="" className='w-20 h-20'/>
                <p>{item.name}</p>
                <p>{item.category}</p>
                <p>{item.price}</p>
                <p className='text-center cursor-pointer' onClick={(e)=>{
                  removeProduct(item._id)
                }}>X</p>
              </div>
            )

          })
        }
      </div>

    </div>
  )
}

export default List