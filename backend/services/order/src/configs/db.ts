import mongoose from "mongoose"

export const connectDb = async ()=>{
    try {
        mongoose.connect(process.env.MONGODB_URL as string)

        console.log("db connected")
    } catch (error) {
        console.log("error db not connected " , error)
    }
}