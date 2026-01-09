import { Sequelize } from "sequelize-typescript";

const sequelize = new Sequelize("kpi_db", "dev_kpi", "dev", {
  host: "localhost",
  dialect: "mssql",
  dialectOptions: {
    options: {
      encrypt: true,
      trustServerCertificate: true,
    },
  },
});

export default sequelize;
