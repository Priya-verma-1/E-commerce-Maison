import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

const uploadToCloudinary = async (filePath) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "products", // optional folder name
    });
    fs.unlinkSync(filePath); // remove local file after upload
    return result.secure_url; // return Cloudinary URL
  } catch (error) {
    throw error;
  }
};

export default uploadToCloudinary;