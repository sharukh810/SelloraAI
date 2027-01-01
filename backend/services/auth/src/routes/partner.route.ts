import express from "express"
import { getPartner, updatePartner, updatePartnerSales } from "../controllers/partner.controllers.js"
import { getAllPublicPartners } from "../controllers/partner.controllers.js"

const partnerRouter = express.Router()

partnerRouter.get("/get",getPartner)
partnerRouter.patch("/update",updatePartner)
partnerRouter.get("/all",getAllPublicPartners)
partnerRouter.post("/update-sale",updatePartnerSales)

export default partnerRouter
