import { Router } from "express";
import {
  createShortUrl,
  getUrlStats,
  redirectShortUrl,
} from "./url.controllers.js";
import rateLimiter from "../../middleware/rateLimiter.js";

const urlRouter = Router();

urlRouter.post("/shorten", rateLimiter, createShortUrl);
urlRouter.get("/:shortCode", redirectShortUrl);
urlRouter.get("/:shortCode/stats", getUrlStats);

export default urlRouter;
