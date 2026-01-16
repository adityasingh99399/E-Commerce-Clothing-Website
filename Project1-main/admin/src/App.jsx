import { useEffect, useState } from "react"
import Navbar from "./Components/Navbar"
import Sidebar from "./Components/Sidebar"
import { Login } from "./Components/Login"
import { Route,Routes } from "react-router-dom"
import Add from "./Pages/Add"
import Order from "./Pages/Order"
import List from "./Pages/List"
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify"
export const backendUrl=import.meta.env.VITE_BACKEND_URL
function App() {
  const [token,settoken]=useState(localStorage.getItem('token')?localStorage.getItem('token'):"")
  useEffect(()=>{
    localStorage.setItem('token',token)

  },[token])
return(
  <div className="w-screen h-screen">
    <ToastContainer/>

    {token===""?
    <Login settoken={settoken}/>
    :
       <div className="w-full ">
        <Navbar settoken={settoken}/>
        <div className="bg-gray-100 w-full h-[1px]"></div>
        <div className="flex  w-full h-screen ">
          <div className="w-[25%]">

          <Sidebar/>
          </div>
          <div className="w-[70%] p-10 ">
            <Routes>
              <Route path="/add" element={<Add token={token}/>}/>
              <Route path="/list" element={<List token={token}/>}/>
              <Route path="/orders" element={<Order token={token}/>}/>
            </Routes>
    
          </div>
        </div>
    
    
       </div>
    }
  </div>
)
  
}

export default App
