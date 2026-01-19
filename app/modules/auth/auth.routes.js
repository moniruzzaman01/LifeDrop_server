import { Router } from "express";
import authControllers from "./auth.controllers.js";

const authRouter = Router();

authRouter.post("/generate-token", authControllers.login);

export default authRouter;
