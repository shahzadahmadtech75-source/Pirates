import mongoose, { mongo } from "mongoose";
import dotenv from 'dotenv'

dotenv.config({
  path : "./.env"
})

const connectDb = async() => {
   try {
     const connect = await mongoose.connect(process.env.MONGO_URI)
     console.log(`MongoDB connected successfully at host : ${connect.connection.host}`);    
   } catch (error) {
    console.log(`Error at : ${error}`);
    
   }
}

export default connectDb