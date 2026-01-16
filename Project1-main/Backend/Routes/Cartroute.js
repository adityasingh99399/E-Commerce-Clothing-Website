import express from 'express'
import { addToCart,updateCart,getUserCart } from '../Controllers/Caercontroller.js'
import authUser from '../Middleware/UserAuth.js'
const cartRoutes=express.Router()
cartRoutes.post('/get',authUser,getUserCart)
cartRoutes.post('/add',authUser,addToCart)
cartRoutes.post('/update',authUser,updateCart)

export default cartRoutes