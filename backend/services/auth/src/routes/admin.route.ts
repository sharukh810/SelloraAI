import express from "express";
import { getAdmin } from "../controllers/admin.controllers";

const adminRouter = express.Router()

adminRouter.get("/", getAdmin)

export default adminRouter