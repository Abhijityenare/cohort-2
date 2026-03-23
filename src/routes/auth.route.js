import { Router } from "express";
import {registerUser} from "../controller/auth.controller.js"
import { registerValidator } from "../validator/auth.validator.js";
import { body , validationResult } from "express-validator";

const authRouter = Router()

authRouter.post('/register',registerValidator,registerUser) 

export default authRouter