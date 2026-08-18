import { createShortUrlService } from "./url.service.js";

export const createShortUrl = async (req, res) => {
  const { url } = req.body;

  try {
    new URL(url);
  } catch {
    return res.status(400).json({
      message: "Invalid URL",
    });
  }

  const result = await createShortUrlService(url);

  return res.status(201).json(result);
};
