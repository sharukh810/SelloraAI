import express from "express"
import { createProduct, deleteProduct, getAllPartnerProduct, getAllPublicProducts, updateProduct } from "../controllers/procduct.controller.js"

const productRouter = express.Router()

productRouter.post("/create",createProduct)
productRouter.get("/all",getAllPartnerProduct)
productRouter.patch("/:id/update",updateProduct)
productRouter.delete("/:id/delete",deleteProduct)
productRouter.get("/all-public",getAllPublicProducts)

export default productRouter