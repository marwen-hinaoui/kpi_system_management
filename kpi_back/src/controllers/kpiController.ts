import { Request, Response } from "express";
import { KPI } from "../models/Kpi.entity";

export const getAllKPIs = async (req: Request, res: Response) => {
  try {
    const kpis = await KPI.findAll();
    res.status(200).json(kpis);
  } catch (error) {
    res.status(500).json({ message: "Error fetching KPIS", error });
  }
};

export const getKPIById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const kpi = await KPI.findByPk(Number(id));
    if (!kpi) return res.status(404).json({ message: "KPI not found" });
    res.status(200).json(kpi);
  } catch (error) {
    res.status(500).json({ message: "Error fetching KPI", error });
  }
};

export const createKPI = async (req: Request, res: Response) => {
  const { name, unit, description } = req.body;
  try {
    const newKPI = await KPI.create({ name, unit, description });
    res.status(201).json(newKPI);
  } catch (error) {
    res.status(500).json({ message: "Error creating KPI", error });
  }
};


export const updateKPI = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, unit, description } = req.body;
  try {
    const kpi = await KPI.findByPk(Number(id));
    if (!kpi) return res.status(404).json({ message: "KPI not found" });

    kpi.name = name ?? kpi.name;
    kpi.unit = unit ?? kpi.unit;
    kpi.description = description ?? kpi.description;

    await kpi.save();
    res.status(200).json(kpi);
  } catch (error) {
    res.status(500).json({ message: "Error updating KPI", error });
  }
};


export const deleteKPI = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const deleted = await KPI.destroy({ where: { id: Number(id) } });
    if (!deleted) return res.status(404).json({ message: "KPI not found" });
    res.status(200).json({ message: "KPI deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting KPI", error });
  }
};