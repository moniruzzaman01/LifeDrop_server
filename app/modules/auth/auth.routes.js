import { Router } from "express";
import authControllers from "./auth.controllers.js";

const authRouter = Router();

authRouter.post("/generate-token", authControllers.getToken);
authRouter.post("/get-role", authControllers.getUserRole);

export default authRouter;
