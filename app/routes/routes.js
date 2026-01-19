import express from "express";
import userRouter from "../modules/users/users.routes.js";
import drRouter from "../modules/donationRequests/dr.routes.js";
import authRouter from "../modules/auth/auth.routes.js";

const router = express.Router();

// V1 Home
router.get("/", (_req, res) => {
  res.send("Welcome To The Version-1 Home Route of life Drop Server");
});
// Users routes
router.use("/users", userRouter);
// Donation Request routes
router.use("/dr", drRouter);
// login routes
router.use("/auth", authRouter);

export default router;
