import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import routes from "./routes/routes.js";

// Recreate __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// routes
app.use("/api/v1", routes);

// landing page
app.get("/", (_req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

export default app;
