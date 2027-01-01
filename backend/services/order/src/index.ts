import express from "express"
import dotenv from "dotenv"
import { connectDb } from "./configs/db.js"
import orderRouter from "./routes/order.route.js"


dotenv.config()

const app = express()
app.use(express.json())


const port = process.env.PORT

app.get("/",(req,res)=>{
    res.json("hello from order server")
})

app.use("/",orderRouter)






app.listen(port,()=>{
    console.log(`order server is running on ${port}`)
    connectDb()

}) 