import express from "express"
import dotenv from "dotenv"
import { connectDb } from "./configs/db.js"
import productRouter from "./routes/product.route.js"

dotenv.config()

const app = express()
app.use(express.json())


const port = process.env.PORT

app.get("/",(req,res)=>{
    res.json("hello from product server")
})

app.use("/",productRouter)




app.listen(port,()=>{
    console.log(`product server is running on ${port}`)
    connectDb()

}) 