import { Sequelize } from "sequelize";
import config from "./config.js";
// Use system DNS resolver (do not force a specific DNS server)

const sequelize = new Sequelize(config.DATABASE_URL, {
  dialect: "postgres",
  logging: false,
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

export default sequelize;
