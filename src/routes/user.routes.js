import { Router } from "express";
import { userCreation,userLogin,passwordupdate} from "../controllers/user.controllers.js";
const userRouter = Router();
userRouter.route('/createaccount').post(userCreation);
userRouter.route('/login').post(userLogin);
userRouter.route('/updatepassword').post(passwordupdate);
export {userRouter};