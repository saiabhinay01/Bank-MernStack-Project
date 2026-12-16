import { Router } from "express";
import { authMiddleware, authSystemUserMiddleware } from "../middlewares/auth.middleware.js";
import { createInitialFundsTransaction, createTransaction } from "../controllers/transaction.controller.js";

const transactionRouter = Router();
transactionRouter.route("/").post(authMiddleware,createTransaction);
transactionRouter.route("/system/intial-funds").post(authSystemUserMiddleware,createInitialFundsTransaction);
export {transactionRouter}