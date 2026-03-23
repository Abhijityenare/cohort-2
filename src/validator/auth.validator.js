import { body,validationResult } from "express-validator"

const validate = (req,res,next) => {
        const error = validationResult(req)

        if (error.isEmpty()) {
            return next()
        }

        res.status(400).json({
            error:error.array()
        })
    }

export const registerValidator = [
    body('username').isString().withMessage('username should be string'),
    body('email').isEmail().withMessage('email should be valid email address'),
    body('password').isLength({ min: 6,max: 12}).withMessage('password should be between 6 to 12 character'),
    validate
]