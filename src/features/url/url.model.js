import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const Url = sequelize.define("Url", {
  originalUrl: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  shortCode: {
    type: DataTypes.STRING(6),
    allowNull: false,
    unique: true,
  },
});

export default Url;
