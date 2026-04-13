import {v2 as cloudinary} from "cloudinary"

const connectCloudinary=async()=>{
    if (!process.env.CLOUDINARY_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_SECRET_KEY) {
        console.warn("Cloudinary is not configured");
        return false;
    }

    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_NAME,
        api_key:process.env.CLOUDINARY_API_KEY,
        api_secret:process.env.CLOUDINARY_SECRET_KEY
    })

    return true;

}

export default connectCloudinary;
