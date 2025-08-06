import { config } from "dotenv";
config(); // ✅ Load .env BEFORE anything else
import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import appRouter from "./routes/index.js";
const app = express();
app.use(morgan("dev"));
// middleware
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use("/api/v1", appRouter);
export default app;
//# sourceMappingURL=app.js.map