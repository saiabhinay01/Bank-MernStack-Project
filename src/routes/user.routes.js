import { Router } from "express";
import { userCreation,userLogin,passwordupdate,userLogout} from "../controllers/user.controllers.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
const userRouter = Router();
userRouter.route('/createaccount').post(userCreation);
userRouter.route('/login').post(userLogin);
userRouter.route('/updatepassword').post(passwordupdate);
userRouter.route('/logout').post(userLogout)
export {userRouter};