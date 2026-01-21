// User types for the job portal

export type UserRole = 'user' | 'freelancer' | 'admin';

export interface BaseUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt: Date;
}

export interface User extends BaseUser {
  role: 'user';
}

export interface Freelancer extends BaseUser {
  role: 'freelancer';
  portfolio?: string;
  skills: string[];
  hourlyRate?: number;
  bio?: string;
  rating?: number;
  completedJobs?: number;
  isVerified?: boolean;
}

export interface Admin extends BaseUser {
  role: 'admin';
}

export type AuthUser = User | Freelancer | Admin;

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: {
    min: number;
    max: number;
  };
  skills: string[];
  category: string;
  postedBy: string;
  postedAt: Date;
  deadline?: Date;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  applicants?: number;
  location?: string;
  type: 'hourly' | 'fixed';
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
  link?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  createdAt: Date;
  read: boolean;
}

export interface ChatConversation {
  id: string;
  participants: string[];
  lastMessage?: ChatMessage;
  updatedAt: Date;
}

// Auth context types
export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: UserRole;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'user' | 'freelancer';
  portfolio?: string;
}
