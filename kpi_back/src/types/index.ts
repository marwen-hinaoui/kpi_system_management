export interface SectionAttribute {
  id: number;
  name: string;
  description?: string;
}

export interface SectionKPI {
  id: number;
  section_id: number;
  kpi_id: number;
  parent_kpi_id?: number | null;
}

export interface KPIAttribute {
  id: number;
  name: string;
  description?: string;
  unit: string;
}
