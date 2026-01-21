import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { JobDetailModal, getDeadlineColor } from '@/components/JobDetailModal';
import { Freelancer, Job } from '@/types';
import { 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  DollarSign,
  Star,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

export default function FreelancerDashboard() {
  const { user } = useAuth();
  const { jobs, getFreelancerStats } = useData();
  const freelancer = user as Freelancer;
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  
  const stats = getFreelancerStats(user?.id || '');
  
  const recommendedJobs = jobs.filter(j => j.status === 'open').slice(0, 3);

  const statsData = [
    { label: 'Active Projects', value: stats.activeProjects, icon: Briefcase, color: 'text-primary' },
    { label: 'Pending Proposals', value: stats.pendingProposals, icon: Clock, color: 'text-warning' },
    { label: 'Completed Jobs', value: stats.completedJobs, icon: CheckCircle2, color: 'text-success' },
    { label: 'Total Earned', value: stats.totalEarned, icon: DollarSign, color: 'text-primary' },
  ];

  const activeProjects = [
    { id: 1, title: 'E-commerce Platform Development', client: 'TechStart Inc.', progress: 65, deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), amount: '$3,500' },
    { id: 2, title: 'Mobile App UI Redesign', client: 'AppVentures', progress: 30, deadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), amount: '$2,200' },
    { id: 3, title: 'API Integration Project', client: 'DataFlow Corp', progress: 85, deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), amount: '$1,800' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Welcome back, {user?.name.split(' ')[0]}! 🎯
            </h1>
            <p className="text-muted-foreground mt-1">
              You have {recommendedJobs.length} new job matches waiting.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-warning/10 text-warning">
              <Star className="h-4 w-4 fill-warning" />
              <span className="font-semibold">{freelancer?.rating || 4.9}</span>
            </div>
            <Button variant="hero">Find Jobs</Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-primary/10 ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Active Projects</CardTitle>
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeProjects.map((project) => {
                  const deadlineInfo = getDeadlineColor(project.deadline);
                  return (
                    <div 
                      key={project.id} 
                      className="p-4 rounded-xl border border-border hover:border-primary/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-foreground">{project.title}</h4>
                          <p className="text-sm text-muted-foreground">{project.client}</p>
                        </div>
                        <span className="text-sm font-semibold text-primary">{project.amount}</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                        <p className={`text-xs ${deadlineInfo.color}`}>
                          ⏱️ {deadlineInfo.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Jobs For You</CardTitle>
              <Button variant="ghost" size="sm">
                See All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendedJobs.map((job) => (
                  <div 
                    key={job.id} 
                    className="space-y-2 cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors"
                    onClick={() => setSelectedJob(job)}
                  >
                    <h4 className="font-medium text-foreground text-sm">{job.title}</h4>
                    <p className="text-sm font-semibold text-primary">
                      ${job.budget.min.toLocaleString()} - ${job.budget.max.toLocaleString()}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {job.skills.slice(0, 2).map((skill, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Earnings Overview</CardTitle>
            <div className="flex items-center gap-2 text-sm text-success">
              <TrendingUp className="h-4 w-4" />
              <span>+12% from last month</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center bg-muted/30 rounded-xl">
              <p className="text-muted-foreground">Earnings chart will appear here</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <JobDetailModal job={selectedJob} open={!!selectedJob} onOpenChange={(open) => !open && setSelectedJob(null)} />
    </DashboardLayout>
  );
}
