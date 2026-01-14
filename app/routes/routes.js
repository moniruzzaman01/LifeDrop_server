import express from "express";

const router = express.Router();

// module routes
router.get("/", (_req, res) => {
  res.send("Welcome To The Version-1 Home Route of life Drop Server");
});

export default router;
