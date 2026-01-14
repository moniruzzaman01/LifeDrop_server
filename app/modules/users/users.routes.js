import { Router } from "express";
import usersControllers from "./users.controllers.js";

const userRouter = Router();

userRouter.get("/all", usersControllers.getAllUsers);

export default userRouter;
