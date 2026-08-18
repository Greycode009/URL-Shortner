import { Router } from "express";
import { createShortUrl } from "./url.controllers.js";

const urlRouter = Router();

urlRouter.post("/shorten", createShortUrl);

export default urlRouter;
