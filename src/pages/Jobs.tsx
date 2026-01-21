import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Job } from '@/types';
import { 
  Search, 
  MapPin, 
  Clock, 
  DollarSign, 
  Briefcase,
  Filter,
  Heart,
  ChevronRight
} from 'lucide-react';

// Mock jobs data
const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Full-Stack Developer for E-commerce Platform',
    description: 'We are looking for an experienced full-stack developer to help build our next-generation e-commerce platform. Must have experience with React, Node.js, and PostgreSQL.',
    budget: { min: 5000, max: 8000 },
    skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'AWS'],
    category: 'Web Development',
    postedBy: 'TechStart Inc.',
    postedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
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
    postedBy: 'FinanceHub',
    postedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    status: 'open',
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
    postedBy: 'TechMedia',
    postedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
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
    postedBy: 'FitLife Co.',
    postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    status: 'open',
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
    postedBy: 'Analytics Pro',
    postedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    status: 'open',
    applicants: 15,
    location: 'Remote',
    type: 'hourly',
  },
];

const categories = [
  'All Categories',
  'Web Development',
  'Mobile Development',
  'UI/UX Design',
  'Content Writing',
  'Data Science',
  'Marketing',
  'Video Editing',
];

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  return 'Just now';
}

function formatBudget(budget: { min: number; max: number }, type: 'hourly' | 'fixed'): string {
  const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  if (type === 'hourly') {
    return `${formatter.format(budget.min)} - ${formatter.format(budget.max)}/hr`;
  }
  return `${formatter.format(budget.min)} - ${formatter.format(budget.max)}`;
}

export default function Jobs() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All Categories' || job.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find Your Next Opportunity
            </h1>
            <p className="text-muted-foreground">
              Browse thousands of jobs from top companies and clients worldwide
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for jobs, skills, or keywords..."
                  className="pl-10 h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="md:w-48 h-12">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="hero" size="lg" className="h-12">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs List */}
      <section className="py-8">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredJobs.length}</span> jobs
            </p>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Card 
                key={job.id} 
                className="hover:border-primary/50 hover:shadow-md transition-all cursor-pointer"
                onClick={() => navigate(`/jobs/${job.id}`)}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-1">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="font-semibold text-lg text-foreground hover:text-primary transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                            <span>{job.postedBy}</span>
                            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {job.location}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatTimeAgo(job.postedAt)}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSaveJob(job.id);
                          }}
                        >
                          <Heart 
                            className={`h-5 w-5 ${savedJobs.includes(job.id) ? 'fill-destructive text-destructive' : ''}`} 
                          />
                        </Button>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {job.description}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.skills.slice(0, 5).map((skill, i) => (
                          <Badge key={i} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                        {job.skills.length > 5 && (
                          <Badge variant="outline">+{job.skills.length - 5} more</Badge>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-1.5 font-semibold text-primary">
                          <DollarSign className="h-4 w-4" />
                          {formatBudget(job.budget, job.type)}
                        </div>
                        <Badge variant="outline" className="capitalize">
                          {job.type === 'hourly' ? 'Hourly' : 'Fixed Price'}
                        </Badge>
                        <span className="text-muted-foreground">
                          <Briefcase className="inline h-4 w-4 mr-1" />
                          {job.applicants} applicants
                        </span>
                      </div>
                    </div>

                    <ChevronRight className="hidden md:block h-5 w-5 text-muted-foreground mt-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">No jobs found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
