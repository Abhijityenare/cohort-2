import dotenv from "dotenv"

dotenv.config()


function errorhandler(err,req,res,next){

    const response = {
        message:'user is already exist'
    }

    if (process.env.NODE_ENVIRONMENT === "development") {
      response.stack = err.stack  
    } 

    res.status(err.status).json(response)
}

export default errorhandler