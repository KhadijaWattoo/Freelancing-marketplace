import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Job } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  MapPin, 
  Briefcase,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface JobDetailModalProps {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function getDeadlineColor(deadline?: Date): { color: string; label: string } {
  if (!deadline) return { color: 'text-muted-foreground', label: 'No deadline' };
  
  const now = new Date();
  const daysLeft = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysLeft < 0) {
    return { color: 'text-muted-foreground', label: 'Past deadline' };
  } else if (daysLeft <= 3) {
    return { color: 'text-destructive', label: `${daysLeft} day${daysLeft !== 1 ? 's' : ''} left` };
  } else if (daysLeft <= 7) {
    return { color: 'text-warning', label: `${daysLeft} days left` };
  } else {
    return { color: 'text-success', label: `${daysLeft} days left` };
  }
}

function formatBudget(budget: { min: number; max: number }, type: 'hourly' | 'fixed'): string {
  const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  if (type === 'hourly') {
    return `${formatter.format(budget.min)} - ${formatter.format(budget.max)}/hr`;
  }
  return `${formatter.format(budget.min)} - ${formatter.format(budget.max)}`;
}

export function JobDetailModal({ job, open, onOpenChange }: JobDetailModalProps) {
  const { user, isAuthenticated } = useAuth();
  const { applyToJob, withdrawApplication, hasApplied } = useData();
  const navigate = useNavigate();
  
  if (!job) return null;
  
  const deadlineInfo = getDeadlineColor(job.deadline);
  const isFreelancer = user?.role === 'freelancer';
  const alreadyApplied = isFreelancer && user ? hasApplied(job.id, user.id) : false;
  
  const handleApply = () => {
    if (!isAuthenticated) {
      onOpenChange(false);
      navigate('/register?type=freelancer');
      return;
    }
    
    if (isFreelancer && user) {
      applyToJob(job.id, user.id);
    }
  };
  
  const handleWithdraw = () => {
    if (isFreelancer && user) {
      withdrawApplication(job.id, user.id);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogTitle className="text-xl font-semibold">{job.title}</DialogTitle>
              <DialogDescription className="mt-1">
                Posted by {job.postedBy}
              </DialogDescription>
            </div>
            <Badge 
              variant={job.status === 'open' ? 'default' : job.status === 'in-progress' ? 'secondary' : 'outline'}
              className="capitalize"
            >
              {job.status.replace('-', ' ')}
            </Badge>
          </div>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          {/* Key Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-4 w-4 text-primary" />
              <span className="font-semibold text-primary">{formatBudget(job.budget, job.type)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{job.location || 'Remote'}</span>
            </div>
            <div className={`flex items-center gap-2 text-sm ${deadlineInfo.color}`}>
              <Calendar className="h-4 w-4" />
              <span className="font-medium">{deadlineInfo.label}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Briefcase className="h-4 w-4" />
              <span>{job.applicants || 0} applicants</span>
            </div>
          </div>
          
          {/* Description */}
          <div>
            <h4 className="font-semibold mb-2">Description</h4>
            <p className="text-muted-foreground">{job.description}</p>
          </div>
          
          {/* Skills */}
          <div>
            <h4 className="font-semibold mb-2">Required Skills</h4>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, i) => (
                <Badge key={i} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </div>
          
          {/* Deadline with Color Coding */}
          {job.deadline && (
            <div className={`p-4 rounded-lg border ${
              deadlineInfo.color === 'text-destructive' ? 'bg-destructive/5 border-destructive/20' :
              deadlineInfo.color === 'text-warning' ? 'bg-warning/5 border-warning/20' :
              deadlineInfo.color === 'text-success' ? 'bg-success/5 border-success/20' :
              'bg-muted/50 border-border'
            }`}>
              <div className="flex items-center gap-2">
                {deadlineInfo.color === 'text-destructive' ? (
                  <AlertCircle className={`h-5 w-5 ${deadlineInfo.color}`} />
                ) : (
                  <Clock className={`h-5 w-5 ${deadlineInfo.color}`} />
                )}
                <div>
                  <p className={`font-medium ${deadlineInfo.color}`}>
                    Deadline: {job.deadline.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className={`text-sm ${deadlineInfo.color}`}>{deadlineInfo.label}</p>
                </div>
              </div>
            </div>
          )}
          
          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            {!isAuthenticated ? (
              <Button variant="hero" className="flex-1" onClick={handleApply}>
                Sign up to Apply
              </Button>
            ) : isFreelancer ? (
              alreadyApplied ? (
                <Button variant="outline" className="flex-1" onClick={handleWithdraw}>
                  Withdraw Application
                </Button>
              ) : (
                <Button variant="hero" className="flex-1" onClick={handleApply} disabled={job.status !== 'open'}>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Apply Now
                </Button>
              )
            ) : (
              <Button variant="hero" className="flex-1" onClick={() => navigate('/chat')}>
                Contact Applicants
              </Button>
            )}
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
