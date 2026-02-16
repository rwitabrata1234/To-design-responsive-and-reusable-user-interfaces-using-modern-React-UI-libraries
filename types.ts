
export interface DashboardStats {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: string;
}

export interface UserData {
  key: string;
  name: string;
  age: number;
  address: string;
  tags: string[];
  status: 'active' | 'suspended' | 'pending';
  lastActive: string;
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  TABLES = 'tables',
  CUSTOM_UI = 'custom_ui'
}
