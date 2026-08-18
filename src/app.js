import express from "express";
import morgan from "morgan";
import urlRouter from "./features/url/url.routes.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/api", urlRouter);

export default app;
