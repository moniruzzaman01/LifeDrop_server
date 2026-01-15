import { Router } from "express";
import usersControllers from "./users.controllers.js";

const userRouter = Router();

userRouter.post("/create", usersControllers.createAUser);
userRouter.get("/all", usersControllers.getAllUsers);

export default userRouter;
