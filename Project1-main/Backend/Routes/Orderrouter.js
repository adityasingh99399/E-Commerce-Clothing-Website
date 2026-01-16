import express from "express";
import {userOrders,placeOrder,placeOrderRazorPay,placeOrderStripe,allOrders,updateStatus} from '../Controllers/Ordercontroller.js'
import adminAuth from '../Middleware/Adminauth.js'
import authUser from "../Middleware/UserAuth.js";

const orderRouter=express.Router();

orderRouter.post('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)

orderRouter.post('/place',authUser,placeOrder)
orderRouter.post('/stripe',authUser,placeOrderStripe)
orderRouter.post('/razorpay',authUser,placeOrderRazorPay)

orderRouter.post('/userorders',authUser,userOrders)

export default orderRouter