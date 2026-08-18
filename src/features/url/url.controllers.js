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

  try {
    const result = await createShortUrlService(url);

    return res.status(201).json({
      success: true,
      message: "Short URL created successfully.",
      data: result,
    });
  } catch (error) {
    console.error("createShortUrl error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create short URL",
    });
  }
};
