import { generateShortCode } from "./url.service.js";

export const createShortUrl = async (req, res) => {
  res.status(200).json({
    message: "Short URL endpoint is working ",
  });
};
