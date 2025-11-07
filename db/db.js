import dotenv from 'dotenv'
import mongoose from 'mongoose'
import mongodb from 'mongodb'
dotenv.config();

const connection = () =>{
    try {
        mongoose.connect(process.env.MONGO_URL)
        console.log("momgodb has been connected")

    }
    catch (err) {
        console.error(err);

    }
}
export default connection

