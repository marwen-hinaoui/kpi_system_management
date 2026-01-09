import express, { Request, Response } from "express";
import sequelize from "./config/db";
import kpiRoute from "./routes/kpi.routes";

const app = express();
const PORT = process.env.PORT || 3034;
 
app.use("/api/kpi", kpiRoute);

app.listen(PORT, async () => {
  try {
    console.log(`Server running on http://localhost:${PORT}`);
    await sequelize.authenticate();
    console.log("====================================");
    console.log("CONNECTED TO DATABASE");
    console.log("====================================");
  } catch (error) {
    console.log("==================ERROR====================");
    console.log(error);
    console.log("=========================================");
  }
});
