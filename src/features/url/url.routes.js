import { Router } from "express";
import { createShortUrl , redirectShortUrl } from "./url.controllers.js";

const urlRouter = Router();

urlRouter.post("/shorten", createShortUrl);
urlRouter.get("/:shortCode", redirectShortUrl);

export default urlRouter;
