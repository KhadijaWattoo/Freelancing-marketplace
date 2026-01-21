import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { PostJobModal } from '@/components/PostJobModal';
import { JobDetailModal, getDeadlineColor } from '@/components/JobDetailModal';
import { Job } from '@/types';
import { 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  Plus,
  ArrowRight,
  DollarSign
} from 'lucide-react';

export default function UserDashboard() {
  const { user } = useAuth();
  const { jobs, getUserStats, freelancers } = useData();
  const [showPostJob, setShowPostJob] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  
  const stats = getUserStats(user?.id || '');
  
  const userJobs = jobs.filter(j => j.status !== 'cancelled').slice(0, 5);
  const topFreelancers = freelancers.slice(0, 3);

  const statsData = [
    { label: 'Active Jobs', value: stats.activeJobs, icon: Briefcase, trend: '+1 this week' },
    { label: 'In Progress', value: stats.inProgress, icon: Clock, trend: '2 near deadline' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle2, trend: '+8 this month' },
    { label: 'Total Spent', value: stats.totalSpent, icon: DollarSign, trend: 'Budget: $15,000' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Welcome back, {user?.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your projects today.
            </p>
          </div>
          <Button variant="hero" onClick={() => setShowPostJob(true)}>
            <Plus className="h-4 w-4" />
            Post a New Job
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.trend}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-primary/10">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Active Jobs</CardTitle>
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userJobs.map((job) => {
                  const deadlineInfo = getDeadlineColor(job.deadline);
                  return (
                    <div 
                      key={job.id} 
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                      onClick={() => setSelectedJob(job)}
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">{job.title}</h4>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>{job.applicants || 0} applicants</span>
                          <span>${job.budget.min.toLocaleString()} - ${job.budget.max.toLocaleString()}</span>
                        </div>
                        {job.deadline && (
                          <p className={`text-xs mt-1 ${deadlineInfo.color}`}>
                            ⏱️ {deadlineInfo.label}
                          </p>
                        )}
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        job.status === 'open' 
                          ? 'bg-success/10 text-success' 
                          : job.status === 'in-progress'
                          ? 'bg-warning/10 text-warning'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {job.status.replace('-', ' ')}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Top Freelancers</CardTitle>
              <Button variant="ghost" size="sm">
                Browse
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topFreelancers.map((freelancer, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold">
                        {freelancer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{freelancer.name}</p>
                      <p className="text-sm text-muted-foreground truncate">{freelancer.skills[0]}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">⭐ {freelancer.rating}</p>
                      <p className="text-xs text-muted-foreground">{freelancer.completedJobs} jobs</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <PostJobModal open={showPostJob} onOpenChange={setShowPostJob} />
      <JobDetailModal job={selectedJob} open={!!selectedJob} onOpenChange={(open) => !open && setSelectedJob(null)} />
    </DashboardLayout>
  );
}
