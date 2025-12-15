export type ModuleKey =
  | "dashboard"
  | "userManagement"
  | "department"
  | "rolesPermissions"
  | "taskManagement"
  | "attendance"
  | "payroll"
  | "aiWarehouse"
  | "reports"
  | "settings";

export interface AppModule {
  key: ModuleKey;
  name: string;
  description: string; 
  path?: string; 
  icon?: React.ComponentType<any>;
}
