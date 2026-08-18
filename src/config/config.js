import dotenv from "dotenv";

dotenv.config();

if (!process.env.PORT) {
  throw new Error("PORT is not defined in environment variables.");
}

const config = {
  PORT: process.env.PORT || 3000,
};

export default config;
