import { Request, Response } from "express";
import redis from "../../../../shared/redis/redis.js";
import { User } from "../model/user.model.js";


export const getPartner = async (req:Request,res:Response)=> {
    try {
        const sessionId = req.cookies?.session

        if(!sessionId){
            res.status(400).json({
                success:false,
                message:"unauthorized"
            })
        }

        const session = await redis.get(`sessionId${sessionId}`)

        if(!session){
            return res.status(400).json({
                success:false,
                message:"expired"
            })
        }
        const sessionData = JSON.parse(session)

        const userId = sessionData.userId

        if(!userId){
            return res.status(400).json({
                success:false,
                message:"invalid session"
            })
        }

        //redis search
        const cachedPartner = await redis.get(`partner:${userId}`)

        if(cachedPartner){
            const partner = JSON.parse(cachedPartner)

            return res.status(200).json({
            success:true,
            data: "redis",partner
        })


        }
        // by mongodb search
        const partner = await User.findById(userId)

        if(!partner){
            return res.status(400).json({
                success:false,
                message:"partner not found"
            })
        }

        await redis.set(`partner:${userId}` , JSON.stringify({partner}) , "EX" , 70*24*60*60)

        return res.status(200).json({
            success:true,
            data: "mongoDb",partner
        })

    } 
    catch (error) {
        return res.status(500).json({
                success:false,
                message:"failed to fetch partner profile"
            })
    }
}