import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Freelancer } from '@/types';
import { 
  Search, 
  Star, 
  Briefcase,
  MessageSquare,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export default function Freelancers() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { freelancers, addNotification } = useData();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFreelancer, setSelectedFreelancer] = useState<Freelancer | null>(null);
  const [showSignupPrompt, setShowSignupPrompt] = useState(false);

  const filteredFreelancers = freelancers.filter((freelancer) => {
    const matchesSearch = 
      freelancer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      freelancer.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (freelancer.bio && freelancer.bio.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesSearch;
  });

  const handleViewFreelancer = (freelancer: Freelancer) => {
    if (!isAuthenticated) {
      setShowSignupPrompt(true);
      return;
    }
    setSelectedFreelancer(freelancer);
  };

  const handleContact = (freelancer: Freelancer) => {
    if (!isAuthenticated) {
      setShowSignupPrompt(true);
      return;
    }
    
    addNotification({
      userId: freelancer.id,
      title: 'New Message',
      message: 'Someone wants to connect with you!',
      type: 'info',
    });
    
    navigate('/chat');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find Top Freelancers
            </h1>
            <p className="text-muted-foreground">
              Browse talented professionals ready to bring your projects to life
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by name, skill, or keyword..."
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Freelancers List */}
      <section className="py-8">
        <div className="container">
          <p className="text-muted-foreground mb-6">
            Showing <span className="font-semibold text-foreground">{filteredFreelancers.length}</span> freelancers
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFreelancers.map((freelancer) => (
              <Card 
                key={freelancer.id} 
                className="hover:border-primary/50 hover:shadow-md transition-all cursor-pointer"
                onClick={() => handleViewFreelancer(freelancer)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-primary text-xl font-bold">
                        {freelancer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground truncate">{freelancer.name}</h3>
                        {freelancer.isVerified && (
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{freelancer.bio}</p>
                      
                      <div className="flex items-center gap-3 mt-2 text-sm">
                        <span className="flex items-center gap-1 text-warning">
                          <Star className="h-4 w-4 fill-warning" />
                          {freelancer.rating || 4.5}
                        </span>
                        <span className="text-muted-foreground">
                          <Briefcase className="inline h-4 w-4 mr-1" />
                          {freelancer.completedJobs || 0} jobs
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-3">
                        {freelancer.skills.slice(0, 3).map((skill, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {freelancer.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{freelancer.skills.length - 3}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between mt-4 pt-3 border-t">
                        <span className="font-semibold text-primary">
                          ${freelancer.hourlyRate || 50}/hr
                        </span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleContact(freelancer);
                          }}
                        >
                          <MessageSquare className="h-4 w-4 mr-1" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredFreelancers.length === 0 && (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">No freelancers found</h3>
              <p className="text-muted-foreground">Try adjusting your search</p>
            </div>
          )}
        </div>
      </section>

      {/* Freelancer Detail Modal */}
      <Dialog open={!!selectedFreelancer} onOpenChange={(open) => !open && setSelectedFreelancer(null)}>
        <DialogContent className="max-w-2xl">
          {selectedFreelancer && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary text-2xl font-bold">
                      {selectedFreelancer.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <DialogTitle className="text-xl flex items-center gap-2">
                      {selectedFreelancer.name}
                      {selectedFreelancer.isVerified && (
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      )}
                    </DialogTitle>
                    <DialogDescription>
                      {selectedFreelancer.bio}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              
              <div className="space-y-6 mt-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-2xl font-bold text-primary">${selectedFreelancer.hourlyRate || 50}</p>
                    <p className="text-sm text-muted-foreground">Hourly Rate</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-2xl font-bold flex items-center justify-center gap-1">
                      <Star className="h-5 w-5 fill-warning text-warning" />
                      {selectedFreelancer.rating || 4.5}
                    </p>
                    <p className="text-sm text-muted-foreground">Rating</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-2xl font-bold">{selectedFreelancer.completedJobs || 0}</p>
                    <p className="text-sm text-muted-foreground">Jobs Done</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedFreelancer.skills.map((skill, i) => (
                      <Badge key={i} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
                
                {selectedFreelancer.portfolio && (
                  <div>
                    <h4 className="font-semibold mb-2">Portfolio</h4>
                    <a 
                      href={selectedFreelancer.portfolio} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center gap-1"
                    >
                      {selectedFreelancer.portfolio}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                )}
                
                <div className="flex gap-3 pt-4 border-t">
                  <Button variant="hero" className="flex-1" onClick={() => handleContact(selectedFreelancer)}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedFreelancer(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Signup Prompt Modal */}
      <Dialog open={showSignupPrompt} onOpenChange={setShowSignupPrompt}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sign Up to Continue</DialogTitle>
            <DialogDescription>
              Create an account to view freelancer details and start connecting with professionals.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="hero" className="flex-1" onClick={() => navigate('/register')}>
              Sign Up
            </Button>
            <Button variant="outline" onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
