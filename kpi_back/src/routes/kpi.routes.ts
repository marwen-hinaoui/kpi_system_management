import { Router } from "express";
import {
  getAllKPIs,
  getKPIById,
  createKPI,
  updateKPI,
  deleteKPI,
} from "../controllers/kpiController";

const router = Router();

router.get("/", getAllKPIs);
router.get("/:id", getKPIById);
router.post("/", createKPI);
router.put("/:id", updateKPI);
router.delete("/:id", deleteKPI);

export default router;
