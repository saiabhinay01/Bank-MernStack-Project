import express from "express";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json({limit:"15kb"})); //to accept json input
app.use(express.urlencoded());//to decode url
app.use(cookieParser());//to access cookies
import { userRouter } from "./config/routes/user.routes.js";
app.use('/user',userRouter)
export {app};