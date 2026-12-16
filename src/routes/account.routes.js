import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createAccount, getUserAccounts,balance} from "../controllers/account.controllers.js";
const accountRouter = Router();
accountRouter.route("/createaccount").post(authMiddleware,createAccount)
accountRouter.route("/getUserAccounts").get(authMiddleware,getUserAccounts)
accountRouter.route("/balance").get(authMiddleware,balance)
export {accountRouter};