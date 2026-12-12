import { Router } from "express";
import { userCreation,userLogin } from "../controllers/user.controllers.js";
const userRouter = Router();
userRouter.route('/createaccount').post(userCreation);
export {userRouter};