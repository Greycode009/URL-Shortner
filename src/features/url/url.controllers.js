import { createShortUrlService } from "./url.service.js";
import Url from "./url.model.js";

export const createShortUrl = async (req, res) => {
  const { url, customCode, expiresAt } = req.body;

  try {
    new URL(url);
  } catch {
    return res.status(400).json({
      message: "Invalid URL",
    });
  }

  if (expiresAt) {
    const date = new Date(expiresAt);
    if (isNaN(date.getTime()) || date <= new Date()) {
      return res.status(422).json({
        success: false,
        message: "Invalid or past Date",
      });
    }
  }

  try {
    if (customCode) {
      const exists = await Url.findOne({ where: { shortCode: customCode } });
      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Custom Code already been use.",
        });
      }
    }

    const result = await createShortUrlService(url, expiresAt, customCode);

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

export const redirectShortUrl = async (req, res) => {
  const { shortCode } = req.params;

  try {
    const urlRecord = await Url.findOne({
      where: { shortCode },
    });

    if (!urlRecord) {
      return res.status(404).json({
        message: "Short URL not found",
      });
    }

    if (urlRecord.expiresAt && new Date() > urlRecord.expiresAt) {
      return res.status(410).json({
        message: "Short URL has expired",
      });
    }

    urlRecord.clicks += 1;
    await urlRecord.save();

    return res.redirect(urlRecord.originalUrl);
  } catch (error) {
    console.error("redirectShortUrl error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to redirect short URL",
    });
  }
};

export const getUrlStats = async (req, res) => {
  const { shortCode } = req.params;
  const urlRecord = await Url.findOne({
    where: { shortCode },
  });
  if (!urlRecord) {
    return res.status(404).json({
      success: false,
      message: "Short URL not found",
    });
  }
  return res.status(200).json({
    success: true,
    shortCode: urlRecord.shortCode,
    clicks: urlRecord.clicks,
  });
};
