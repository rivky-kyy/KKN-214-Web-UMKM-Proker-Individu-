import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "nvvqglpa",
  api_key: process.env.CLOUDINARY_API_KEY || "262918917895973",
  api_secret: process.env.CLOUDINARY_API_SECRET || "tszfNXog6VXJQ7n6Qy6ovd4YsOk",
  secure: true,
});

export default cloudinary;
