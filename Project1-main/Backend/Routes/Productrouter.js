import {addProducts,removeProduct,listProducts,singleProduct} from "../Controllers/Productcontroller.js"
import express from 'express';
import upload from "../Middleware/Multer.js";
import adminAuth from "../Middleware/Adminauth.js";



const productRouter=express.Router();

productRouter.post('/add',adminAuth,upload.fields([
    {name:"image1",maxCount:1},
    {name:"image2",maxCount:1},
    {name:"image3",maxCount:1},
    {name:"image4",maxCount:1},
]),addProducts);
productRouter.post('/remove',adminAuth,removeProduct)
productRouter.post('/single',singleProduct)
productRouter.get('/list',listProducts)

export default productRouter