import 'dotenv/config';
import express from 'express'
import cors from 'cors'
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import productRouter from './routes/productRoute.js';
import userRouter from './routes/userRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

const app=express();
const port=process.env.PORT || 4000

//middleware

app.use(express.json());
app.use(cors());



//API ENDPOINTS
app.use('/api/user',userRouter);
app.use("/api/product",productRouter)
app.use("/api/cart",cartRouter)
app.use('/api/order',orderRouter)

app.get('/',(req,res)=>{
    res.json({success:true,message:'Backend is running'})
})

const startServer = async () => {
    try {
        await connectDB();
        await connectCloudinary();

        app.listen(port,()=>{
            console.log(`Server listening on port ${port}`);    
        })
    } catch (error) {
        console.error('Server startup aborted because a required service failed to connect.');
        process.exit(1);
    }
}

startServer()


