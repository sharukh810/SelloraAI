import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import { connectDb } from "./configs/db.js"
import authRouter from "./routes/auth.route.js"
import adminRouter from "./routes/admin.route.js"
import partnerRouter from "./routes/partner.route.js"
dotenv.config()

const app = express()
app.use(express.json())
app.use(cookieParser())

const port = process.env.PORT

app.get("/",(req,res)=>{
    res.json("hello from auth server")
})

app.use("/", authRouter )
app.use("/admin", adminRouter )
app.use("/partner", partnerRouter)


app.listen(port,()=>{
    console.log(`auth server is running on ${port}`)
    connectDb()
}) 