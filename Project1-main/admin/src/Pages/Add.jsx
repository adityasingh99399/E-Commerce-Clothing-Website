import React, { useState } from 'react'
import { assets } from '../assets/admin_assets/assets'
import axios from 'axios';
import { toast } from 'react-toastify';

function Add({token}) {
  const backendUrl=import.meta.env.VITE_BACKEND_URL;
  const [Image1, setImage1] = useState("")
  const [Image2, setImage2] = useState("")
  const [Image3, setImage3] = useState("")
  const [Image4, setImage4] = useState("")
  const [name, setname] = useState("")
  const [description, setdescription] = useState("")
  const [price, setprice] = useState("")
   const [category, setcategory] = useState("Men")
   const [subcategory, setsubcategory] = useState("Topwear")
   const [sizes, setsizes] = useState([])
   const [bestseller,setbestseller]=useState(false)
   const onSubmitHandler=async(e)=>{
    e.preventDefault();
    try {
      const formData=new FormData();
      formData.append('name',name)
      formData.append('description',description)
      formData.append('price',price)
      formData.append('category',category)
      formData.append('subCategory',subcategory)
      formData.append('sizes',JSON.stringify(sizes))
      formData.append('bestSeller',bestseller)
      formData.append("image1", Image1);
      formData.append("image2", Image2);
      formData.append("image3", Image3);
      
     formData.append("image4", Image4);
      const response=await axios.post(backendUrl+"/api/product/add",formData,{
        headers:{token}
      })
      // console.log(response.data,response.data.success)
      if(response.data.success){
        toast.success(response.data.message)
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setprice('')
        setname('')
        setdescription('')
        setsizes([])
        setcategory('Men')
        setsubcategory('Topwear')
        setbestseller(false)
        
      }
    } catch (error) {
      console.log("error occured" , error)
      toast.error(error.message)
      
    }
   }
  return (
    <div className='p-5 '>
      <form action="" onSubmit={onSubmitHandler} className='flex flex-col gap-3 text-gray-500'>
      
      <div>
        Upload Image
      </div>
      <div className=' flex gap-2 h-[96px] mb-2'>
        <label htmlFor="image1"  className=''>
          <img src={Image1? URL.createObjectURL(Image1): assets.upload_area} alt=""  className='w-24 h-24 overflow-hidden'/>

        <input type="file" name="" id="image1" className='w-0' onChange={(e)=>{setImage1(e.target.files[0])}} />
        </label>
       <label htmlFor="image2"  className=''>
          <img src={Image2? URL.createObjectURL(Image2): assets.upload_area} alt=""  className='w-24 h-24 overflow-hidden'/>

        <input type="file" name="" id="image2" className='w-0' onChange={(e)=>{setImage2(e.target.files[0])}} />
        </label>
       <label htmlFor="image3"  className=''>
          <img src={Image3? URL.createObjectURL(Image3): assets.upload_area} alt=""  className='w-24 h-24 overflow-hidden'/>

        <input type="file" name="" id="image3" className='w-0' onChange={(e)=>{setImage3(e.target.files[0])}} />
        </label>
        <label htmlFor="image4"  className=''>
          <img src={Image4? URL.createObjectURL(Image4): assets.upload_area} alt=""  className='w-24 h-24 overflow-hidden'/>

        <input type="file" name="" id="image4" className='w-0' onChange={(e)=>{setImage4(e.target.files[0])}} />
        </label>
      </div>
      <div>
      <div className='mb-2'>
        Product Name
      </div>
      <div>
        <input onChange={(e)=>{
          setname(e.target.value)
        }} type="text" name="" value={name} placeholder='Type here' id=""  className='border-[1px] border-gray-200 w-[50%] px-2 py-2' required/>
      </div>

      </div>
      <div className='mb-2'>
      <div className='mb-2'>
        Product Description
      </div>
      <div>
        <textarea 
        onChange={(e)=>{
          setdescription(e.target.value)
        }} 
        
         type="text" name="" value={description}  placeholder='Type here' id=""  className='border-[1px] border-gray-200 w-[50%] px-2 py-2' required/>
      </div>

      </div>
      <div className='flex gap-7'>
        <div>
          <div className='pb-1.5'>
            Product Category
          </div>
          <div>
            <select 
            value={category}
             onChange={(e)=>{
          setcategory(e.target.value)
        }} 
             name="" id="" className='border border-gray-200 bordr-[1px] px-2 py-1'>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
        </div>
        <div>
          <div className='pb-1.5'>
          Sub-Category
          </div>
          <div>
            <select
            value={subcategory}
             onChange={(e)=>{
          setsubcategory(e.target.value)
        }} 
             name="" id="" className='border border-gray-200 bordr-[1px] px-2 py-1'>
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>
        </div>
        <div>
          <div className='pb-1.5'>
            Price
          </div>
          <div>
           <input 
            onChange={(e)=>{
          setprice(e.target.value)
        }} 
           type="number" name="" id="" placeholder='price' className={`  border border-gray-200 bordr-[1px] px-2 py-0.5 `}/>
          </div>
        </div>
      </div>
      <div>
        <div className='pb-2'>
          Product Sizes
        </div>
        <div className='flex gap-3'>
          <div 
          onClick={()=>{
             setsizes(sizes.includes('S')?sizes.filter(items=>items!='S'):[...sizes,"S"])
           
          }}
         className={`  border border-gray-200 bordr-[1px] px-2 py-0.5  cursor-pointer ${sizes.includes('S')?"bg-pink-100":"bg-gray-200" } select-none`}>
            S
          </div>
          <div 
             onClick={()=>{
             setsizes(sizes.includes('M')?sizes.filter(items=>items!='M'):[...sizes,"M"])
           
          }}
        className={`  border border-gray-200 bordr-[1px] px-2 py-0.5  cursor-pointer ${sizes.includes('M')?"bg-pink-100":"bg-gray-200" } select-none`}>
            M
          </div>
          <div
             onClick={()=>{
             setsizes(sizes.includes('L')?sizes.filter(items=>items!='L'):[...sizes,"L"])
           
          }}
          className={`  border border-gray-200 bordr-[1px] px-2 py-0.5  cursor-pointer ${sizes.includes('L')?"bg-pink-100":"bg-gray-200" } select-none`}>
            L
          </div>
          <div 
             onClick={()=>{
             setsizes(sizes.includes('XL')?sizes.filter(items=>items!='XL'):[...sizes,"XL"])
           
          }}
         className={`  border border-gray-200 bordr-[1px] px-2 py-0.5 cursor-pointer ${sizes.includes('XL')?"bg-pink-100":"bg-gray-200" } select-none`}>
            XL
          </div>
          <div 
             onClick={()=>{
             setsizes(sizes.includes('XXL')?sizes.filter(items=>items!='XXL'):[...sizes,"XXL"])
           
          }}
         className={`  border border-gray-200 bordr-[1px] px-2 py-0.5  cursor-pointer ${sizes.includes('XXL')?"bg-pink-100":"bg-gray-200" } select-none`}>
            XXL
          </div>
        </div>

      </div>
      <div className='mt-2'>
        <input 
        value={bestseller}
         onChange={(e)=>{
          setbestseller(!bestseller)
        }}  type="checkbox" id="bestseller" />
        <label htmlFor="bestseller"> BestSeller</label>

      </div>
      
      <button className='bg-black text-white active:bg-gray-700 w-[120px] py-1'> ADD</button>


      </form>


    </div>
  )
}

export default Add