import { Router } from "express";
import usersControllers from "./users.controllers.js";

const userRouter = Router();

userRouter.post("/create", usersControllers.createAUser);
userRouter.post("/update/:userId", usersControllers.updateAnUser);
userRouter.get("/all", usersControllers.getAllUsers);
userRouter.get("/:email", usersControllers.getAUser);

export default userRouter;
