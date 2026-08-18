import Url from "./url.model.js";

const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export const generateShortCode = () => {
  let shortCode = "";

  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    shortCode += characters[randomIndex];
  }

  return shortCode;
};

export const createShortUrlService = async (url) => {
  const shortCode = generateShortCode();
  const existingUrl = await Url.findOne({
    where: { shortCode },
  });
  if (existingUrl) {
    let shortCode;

    do {
      shortCode = generateShortCode();

      const existingUrl = await Url.findOne({
        where: { shortCode },
      });
    } while (existingUrl);
  }

  const urlRecord = await Url.create({
    originalUrl: url,
    shortCode,
  });

  return urlRecord;
};
