import React, { useEffect, useState } from 'react'
import { backendUrl } from '../App'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/admin_assets/assets'

export default function Order({token}) {
  const [Orders, setOrders] = useState([])
  const fetchAllOrders=async ()=>{
    if(!token){
      return null
    }
    try {
      
      const response=await axios.post(backendUrl+"/api/order/list",{},{headers:{token}})
      // console.log(response)
      if(response.data.success){
        setOrders(response.data.orders)
        // console.log(response.data.orders)
      }
      else{
        toast.error(response.data.message)
      }
      
    } catch (error) {
      
      console.log(error.message)
    }

  }
  const onSubmitHandler = async(event,orderId)=>{
    try {
      const response= await axios.post(backendUrl+"/api/order/status",{orderId,status:event.target.value},{headers:{ token}})
      // console.log(response)
      if(response.data.success){
        await fetchAllOrders()
        toast.success("Status Updated")

      }
      
    } catch (error) {
      console.log(error.message)
      toast.error(error.message)
      
    }

  }
  // useEffect(()=>{
  //   console.log("Here are Orders",Orders)

  // },[Orders])
  useEffect(()=>{
    fetchAllOrders()
  },[token])
  return (
    <div>
      <div className='text-[20px] text-gray-500'>
        Order Page
      </div>
      <div className='flex flex-col gap-3 pt-2'>
        {
          Orders.map((order,index)=>(
            <div key={index} className='  flex p-6 justify-around border-[1px] border-gray-200 text-gray-500 '>
              <div>
                <img src={assets.parcel_icon} alt="" />

              </div>
              <div>

              <div className='flex flex-col text-[13px] mb-3 '>
              
              {
                order.items.map((item,index)=>{
                  return(

                    <div key={index}>
                      {item.name} <span>X</span> {item.quantity} {item.size}
                    </div>
                  )

                })
              }

              </div>
              <div className='w-70'>
                <div>
                  {order.address.street}
                </div>
                <div>
                  {order.address.city} , {order.address.state} , {order.address.country} , {order.address.zipcode}
                </div>
                
              </div>

              </div>
              <div>
                <div>
                  items : {order.items.length}
                </div>
                <div>
                  Method : {order.paymentMethod}
                </div>
                <div>
                  payment:
                </div>
                <div>
                  Date: { new Date(order.date).toLocaleDateString()}
                </div>
              </div>
              <div>
                <div>
                  ${order.amount}
                </div>
              </div>
              <div>
                <select onChange={(e)=>{onSubmitHandler(e,order._id)}} name="" value={order.status} id="" className='border-[1px] pr-5 border-gray-300 font-semibold p-2'>
                  <option value="Order Placed"> Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>


           
            </div>

          ))
        }
      </div>

    </div>
  )
}
