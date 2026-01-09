import { KPIAttribute } from "../types";
import {
  AllowNull,
  AutoIncrement,
  Column,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";

@Table({
  tableName: "kpi",
  timestamps: false,
})
export class KPI extends Model implements KPIAttribute {
  @PrimaryKey
  @AllowNull(false)
  @AutoIncrement
  @Column
  declare id: number;

  @AllowNull(false)
  @Column
  declare name: string;

  @AllowNull(false)
  @Column
  declare unit: string;

  @AllowNull(false)
  @Column
  declare description: string;
}
