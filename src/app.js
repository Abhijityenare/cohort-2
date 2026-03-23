import express from "express"
import authRouter from "./routes/auth.route.js"
import errorhandler from "./middleware/error.middleware.js"
import dotenv from "dotenv"


dotenv.config()
const app = express()
app.use(express.json())


app.use("/api/auth",authRouter)


app.use(errorhandler)
export default app