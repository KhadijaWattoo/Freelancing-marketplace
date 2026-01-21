import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Users, 
  Briefcase, 
  DollarSign, 
  TrendingUp,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MoreVertical
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const stats = [
  { label: 'Total Users', value: '12,453', icon: Users, trend: '+542 this month', trendUp: true },
  { label: 'Total Freelancers', value: '8,291', icon: Briefcase, trend: '+328 this month', trendUp: true },
  { label: 'Active Jobs', value: '3,847', icon: Briefcase, trend: '+156 this week', trendUp: true },
  { label: 'Revenue', value: '$234,567', icon: DollarSign, trend: '+18% from last month', trendUp: true },
];

const recentUsers = [
  { id: 1, name: 'John Smith', email: 'john@example.com', role: 'user', status: 'active', joined: '2 hours ago' },
  { id: 2, name: 'Emma Wilson', email: 'emma@example.com', role: 'freelancer', status: 'pending', joined: '5 hours ago' },
  { id: 3, name: 'Michael Brown', email: 'michael@example.com', role: 'user', status: 'active', joined: '1 day ago' },
  { id: 4, name: 'Sarah Davis', email: 'sarah@example.com', role: 'freelancer', status: 'active', joined: '2 days ago' },
];

const pendingReviews = [
  { id: 1, type: 'Freelancer Verification', name: 'David Lee', submitted: '3 hours ago' },
  { id: 2, type: 'Job Report', name: 'Spam job posting', submitted: '6 hours ago' },
  { id: 3, type: 'User Complaint', name: 'Payment issue', submitted: '1 day ago' },
];

const recentActivity = [
  { id: 1, action: 'New user registered', user: 'John Smith', time: '2 minutes ago', type: 'user' },
  { id: 2, action: 'Job completed', user: 'Emma Wilson', time: '15 minutes ago', type: 'success' },
  { id: 3, action: 'Report submitted', user: 'Anonymous', time: '1 hour ago', type: 'warning' },
  { id: 4, action: 'Freelancer verified', user: 'Michael Brown', time: '2 hours ago', type: 'success' },
];

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.name}. Here's your platform overview.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="h-8 px-3 gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              System Online
            </Badge>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3 text-success" />
                      <span className="text-xs text-success">{stat.trend}</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-primary/10">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Users */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Recent Users</CardTitle>
              <Button variant="ghost" size="sm">
                View All Users
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentUsers.map((user) => (
                  <div 
                    key={user.id} 
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold text-sm">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={user.role === 'freelancer' ? 'default' : 'secondary'}>
                        {user.role}
                      </Badge>
                      <Badge 
                        variant="outline"
                        className={user.status === 'active' ? 'border-success text-success' : 'border-warning text-warning'}
                      >
                        {user.status}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit User</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Suspend</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pending Reviews */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Pending Reviews</CardTitle>
              <Badge variant="destructive">{pendingReviews.length}</Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingReviews.map((review) => (
                  <div key={review.id} className="p-3 rounded-lg border border-border">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-warning/10">
                        <AlertTriangle className="h-4 w-4 text-warning" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm">{review.type}</p>
                        <p className="text-sm text-muted-foreground">{review.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">{review.submitted}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="default" className="flex-1">
                        Review
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        Dismiss
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'success' ? 'bg-success/10' : 
                    activity.type === 'warning' ? 'bg-warning/10' : 
                    'bg-primary/10'
                  }`}>
                    {activity.type === 'success' ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : activity.type === 'warning' ? (
                      <AlertTriangle className="h-4 w-4 text-warning" />
                    ) : (
                      <Users className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{activity.action}</span>
                      {' by '}
                      <span className="text-muted-foreground">{activity.user}</span>
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
