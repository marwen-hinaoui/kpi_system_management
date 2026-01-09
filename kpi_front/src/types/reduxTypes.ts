import { KPI } from "../models/KPI";
import { Section } from "../models/Section";

export interface ReduxTypes {
  testArray?: number[];
  isLoading: boolean;
  kpis: KPI[];
  sections: Section[];
  token: string | null;
  fullname: string;
  role: string;
  isAuthenticated: boolean;
  redirection: string;
  networkErrorMsg: string;
  userId: string;
}
