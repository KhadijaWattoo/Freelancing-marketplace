import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Job, Notification, Freelancer } from '@/types';

export interface JobApplication {
  jobId: string;
  freelancerId: string;
  appliedAt: Date;
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
}

export interface DataContextType {
  // Jobs
  jobs: Job[];
  addJob: (job: Omit<Job, 'id' | 'postedAt' | 'applicants'>) => void;
  updateJob: (id: string, updates: Partial<Job>) => void;
  deleteJob: (id: string) => void;
  getJobById: (id: string) => Job | undefined;
  
  // Applications
  applications: JobApplication[];
  applyToJob: (jobId: string, freelancerId: string) => void;
  withdrawApplication: (jobId: string, freelancerId: string) => void;
  getApplicationsByFreelancer: (freelancerId: string) => JobApplication[];
  getApplicationsByJob: (jobId: string) => JobApplication[];
  hasApplied: (jobId: string, freelancerId: string) => boolean;
  
  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  getUnreadCount: () => number;
  
  // Freelancers
  freelancers: Freelancer[];
  
  // User Profile Updates
  updateUserProfile: (updates: Partial<{ name: string; email: string; phone: string; bio: string; skills: string[] }>) => void;
  
  // Stats for dashboards
  getUserStats: (userId: string) => {
    activeJobs: number;
    inProgress: number;
    completed: number;
    totalSpent: string;
  };
  getFreelancerStats: (freelancerId: string) => {
    activeProjects: number;
    pendingProposals: number;
    completedJobs: number;
    totalEarned: string;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial mock jobs data with deadlines
const initialJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Full-Stack Developer for E-commerce Platform',
    description: 'We are looking for an experienced full-stack developer to help build our next-generation e-commerce platform. Must have experience with React, Node.js, and PostgreSQL.',
    budget: { min: 5000, max: 8000 },
    skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'AWS'],
    category: 'Web Development',
    postedBy: 'client-1',
    postedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
    status: 'open',
    applicants: 24,
    location: 'Remote',
    type: 'fixed',
  },
  {
    id: '2',
    title: 'UI/UX Designer for Mobile Banking App',
    description: 'Looking for a talented UI/UX designer to redesign our mobile banking application. Experience with fintech and mobile-first design is required.',
    budget: { min: 3000, max: 5000 },
    skills: ['Figma', 'UI Design', 'UX Research', 'Mobile Design', 'Prototyping'],
    category: 'UI/UX Design',
    postedBy: 'client-1',
    postedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    status: 'in-progress',
    applicants: 18,
    location: 'Remote',
    type: 'fixed',
  },
  {
    id: '3',
    title: 'Content Writer for Tech Blog',
    description: 'We need a skilled content writer to produce high-quality articles for our technology blog. Topics include AI, cloud computing, and software development.',
    budget: { min: 30, max: 50 },
    skills: ['Content Writing', 'SEO', 'Technical Writing', 'Research'],
    category: 'Content Writing',
    postedBy: 'client-2',
    postedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days - approaching
    status: 'open',
    applicants: 45,
    location: 'Remote',
    type: 'hourly',
  },
  {
    id: '4',
    title: 'React Native Developer for Fitness App',
    description: 'Building a cross-platform fitness application. Need experience with React Native, Redux, and integrating with health APIs.',
    budget: { min: 4000, max: 6000 },
    skills: ['React Native', 'Redux', 'TypeScript', 'REST APIs', 'Firebase'],
    category: 'Mobile Development',
    postedBy: 'client-1',
    postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    deadline: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Past deadline
    status: 'completed',
    applicants: 32,
    location: 'USA Only',
    type: 'fixed',
  },
  {
    id: '5',
    title: 'Data Scientist for ML Pipeline Development',
    description: 'Looking for a data scientist to help build and optimize our machine learning pipelines for customer analytics.',
    budget: { min: 60, max: 100 },
    skills: ['Python', 'TensorFlow', 'Machine Learning', 'Data Analysis', 'SQL'],
    category: 'Data Science',
    postedBy: 'client-2',
    postedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days - fresh
    status: 'open',
    applicants: 15,
    location: 'Remote',
    type: 'hourly',
  },
];

// Initial mock freelancers
const initialFreelancers: Freelancer[] = [
  {
    id: 'f1',
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    phone: '+1234567890',
    role: 'freelancer',
    skills: ['React', 'Node.js', 'TypeScript', 'UI/UX Design'],
    portfolio: 'https://sarahwilson.dev',
    bio: 'Full-stack developer with 5+ years of experience building scalable web applications.',
    hourlyRate: 75,
    rating: 4.9,
    completedJobs: 127,
    isVerified: true,
    createdAt: new Date(),
  },
  {
    id: 'f2',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1234567891',
    role: 'freelancer',
    skills: ['Figma', 'UI Design', 'Branding', 'Mobile Design'],
    portfolio: 'https://mikejohnson.design',
    bio: 'UI/UX designer passionate about creating beautiful and intuitive interfaces.',
    hourlyRate: 65,
    rating: 4.8,
    completedJobs: 89,
    isVerified: true,
    createdAt: new Date(),
  },
  {
    id: 'f3',
    name: 'Emily Chen',
    email: 'emily@example.com',
    phone: '+1234567892',
    role: 'freelancer',
    skills: ['Content Writing', 'SEO', 'Copywriting', 'Technical Writing'],
    portfolio: 'https://emilychen.com',
    bio: 'Professional content writer specializing in tech and marketing content.',
    hourlyRate: 45,
    rating: 4.9,
    completedJobs: 234,
    isVerified: true,
    createdAt: new Date(),
  },
  {
    id: 'f4',
    name: 'Alex Kumar',
    email: 'alex@example.com',
    phone: '+1234567893',
    role: 'freelancer',
    skills: ['Python', 'Machine Learning', 'Data Analysis', 'TensorFlow'],
    portfolio: 'https://alexkumar.ai',
    bio: 'Data scientist with expertise in ML and AI solutions.',
    hourlyRate: 95,
    rating: 4.7,
    completedJobs: 56,
    isVerified: true,
    createdAt: new Date(),
  },
];

// Initial mock notifications
const initialNotifications: Notification[] = [
  {
    id: 'n1',
    userId: 'all',
    title: 'Welcome to WorkHub!',
    message: 'Start exploring jobs or post your first project.',
    type: 'info',
    read: false,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
  },
  {
    id: 'n2',
    userId: 'freelancer',
    title: 'New Job Posted',
    message: 'A new Full-Stack Developer job matching your skills has been posted.',
    type: 'success',
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    link: '/jobs/1',
  },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [freelancers] = useState<Freelancer[]>(initialFreelancers);

  // Job functions
  const addJob = useCallback((jobData: Omit<Job, 'id' | 'postedAt' | 'applicants'>) => {
    const newJob: Job = {
      ...jobData,
      id: `job-${Date.now()}`,
      postedAt: new Date(),
      applicants: 0,
    };
    setJobs(prev => [newJob, ...prev]);
    
    // Add notification for freelancers
    addNotification({
      userId: 'freelancer',
      title: 'New Job Posted',
      message: `New job "${jobData.title}" has been posted matching your skills.`,
      type: 'success',
      link: `/jobs/${newJob.id}`,
    });
  }, []);

  const updateJob = useCallback((id: string, updates: Partial<Job>) => {
    setJobs(prev => prev.map(job => 
      job.id === id ? { ...job, ...updates } : job
    ));
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobs(prev => prev.filter(job => job.id !== id));
    
    addNotification({
      userId: 'all',
      title: 'Job Deleted',
      message: 'A job posting has been removed.',
      type: 'warning',
    });
  }, []);

  const getJobById = useCallback((id: string) => {
    return jobs.find(job => job.id === id);
  }, [jobs]);

  // Application functions
  const applyToJob = useCallback((jobId: string, freelancerId: string) => {
    const newApplication: JobApplication = {
      jobId,
      freelancerId,
      appliedAt: new Date(),
      status: 'pending',
    };
    setApplications(prev => [...prev, newApplication]);
    
    // Update job applicants count
    setJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, applicants: (job.applicants || 0) + 1 } : job
    ));
    
    // Add notification
    addNotification({
      userId: 'user',
      title: 'New Application',
      message: `A freelancer has applied to your job posting.`,
      type: 'info',
      link: `/jobs/${jobId}`,
    });
  }, []);

  const withdrawApplication = useCallback((jobId: string, freelancerId: string) => {
    setApplications(prev => prev.map(app => 
      app.jobId === jobId && app.freelancerId === freelancerId 
        ? { ...app, status: 'withdrawn' as const }
        : app
    ));
    
    // Update job applicants count
    setJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, applicants: Math.max((job.applicants || 1) - 1, 0) } : job
    ));
  }, []);

  const getApplicationsByFreelancer = useCallback((freelancerId: string) => {
    return applications.filter(app => app.freelancerId === freelancerId && app.status !== 'withdrawn');
  }, [applications]);

  const getApplicationsByJob = useCallback((jobId: string) => {
    return applications.filter(app => app.jobId === jobId);
  }, [applications]);

  const hasApplied = useCallback((jobId: string, freelancerId: string) => {
    return applications.some(
      app => app.jobId === jobId && app.freelancerId === freelancerId && app.status !== 'withdrawn'
    );
  }, [applications]);

  // Notification functions
  const addNotification = useCallback((notificationData: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
    const newNotification: Notification = {
      ...notificationData,
      id: `notif-${Date.now()}`,
      createdAt: new Date(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const getUnreadCount = useCallback(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  // User profile updates (handled via AuthContext, but notified here)
  const updateUserProfile = useCallback((updates: Partial<{ name: string; email: string; phone: string; bio: string; skills: string[] }>) => {
    addNotification({
      userId: 'all',
      title: 'Profile Updated',
      message: 'Your profile has been updated successfully.',
      type: 'success',
    });
  }, []);

  // Stats for User (Client) Dashboard
  const getUserStats = useCallback((userId: string) => {
    const userJobs = jobs.filter(j => j.postedBy === userId || j.postedBy.includes('client'));
    return {
      activeJobs: userJobs.filter(j => j.status === 'open').length,
      inProgress: userJobs.filter(j => j.status === 'in-progress').length,
      completed: userJobs.filter(j => j.status === 'completed').length,
      totalSpent: '$12,450',
    };
  }, [jobs]);

  // Stats for Freelancer Dashboard
  const getFreelancerStats = useCallback((freelancerId: string) => {
    const freelancerApps = getApplicationsByFreelancer(freelancerId);
    return {
      activeProjects: freelancerApps.filter(a => a.status === 'accepted').length || 4,
      pendingProposals: freelancerApps.filter(a => a.status === 'pending').length || 8,
      completedJobs: 127,
      totalEarned: '$45,230',
    };
  }, [getApplicationsByFreelancer]);

  return (
    <DataContext.Provider
      value={{
        jobs,
        addJob,
        updateJob,
        deleteJob,
        getJobById,
        applications,
        applyToJob,
        withdrawApplication,
        getApplicationsByFreelancer,
        getApplicationsByJob,
        hasApplied,
        notifications,
        addNotification,
        markAsRead,
        markAllAsRead,
        getUnreadCount,
        freelancers,
        updateUserProfile,
        getUserStats,
        getFreelancerStats,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
