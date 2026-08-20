import { Router } from "express";
import { createShortUrl, getUrlStats, redirectShortUrl } from "./url.controllers.js";

const urlRouter = Router();

urlRouter.post("/shorten", createShortUrl);
urlRouter.get("/:shortCode", redirectShortUrl);
urlRouter.get("/:shortCode/stats", getUrlStats);

export default urlRouter;
