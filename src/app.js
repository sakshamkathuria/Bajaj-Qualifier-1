import express from "express";
import cors from "cors";
import bfhlRoutes from "./routes/bfhl.routes.js";
import healthRoutes from "./routes/health.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/bfhl", bfhlRoutes);

app.use(errorHandler);

export default app;
