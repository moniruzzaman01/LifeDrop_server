import { Router } from "express";
import drControllers from "./dr.controllers.js";

const drRouter = Router();

drRouter.post("/create", drControllers.createADR);
drRouter.get("/all", drControllers.getAllDRs);
drRouter.get("/requester/:requesterId", drControllers.getADR);

export default drRouter;
