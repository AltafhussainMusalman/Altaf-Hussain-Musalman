
export type UserRole = 'admin' | 'client' | 'guest';

export interface UserSession {
  email: string;
  role: UserRole;
  name: string;
  photo: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: 'hardware' | 'software' | 'personnel' | 'cloud' | 'infrastructure' | 'cybersecurity';
  status: 'available' | 'in-use' | 'maintenance' | 'offline';
}

export interface ProjectTask {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  completed: boolean;
  dueDate: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface Project {
  id: string;
  name: string;
  progress: number;
  color: string;
  status: 'planning' | 'active' | 'completed' | 'on-hold';
  items?: ProjectItem[];
  tasks?: ProjectTask[];
  team?: TeamMember[];
}

export interface Client {
  id: string;
  name: string;
  email: string;
  status: string;
  avatar: string;
}

export interface BiometricLog {
  id: string;
  action: string;
  time: string;
  status: 'granted' | 'denied' | 'pending';
}

export interface Transaction {
  id: string;
  customer: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  stock: number;
  reorderLevel: number;
}

export interface Deployment {
  id: string;
  nodeName: string;
  region: string;
  status: 'success' | 'failed' | 'in-progress';
  timestamp: string;
  version: string;
}
