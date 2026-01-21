import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { 
  UserPlus, 
  Search, 
  Briefcase, 
  MessageSquare, 
  CheckCircle2,
  DollarSign,
  ArrowRight
} from 'lucide-react';

interface Step {
  id: number;
  icon: React.ElementType;
  title: string;
  shortDescription: string;
  fullDescription: string;
  details: string[];
  forWho: 'client' | 'freelancer' | 'both';
}

const steps: Step[] = [
  {
    id: 1,
    icon: UserPlus,
    title: 'Create Your Account',
    shortDescription: 'Sign up as a client or freelancer in minutes.',
    fullDescription: 'Getting started with WorkHub is simple and free. Create your account to access all features and connect with professionals worldwide.',
    details: [
      'Choose your account type: Client or Freelancer',
      'Fill in your basic information and verify your email',
      'Complete your profile to stand out',
      'Set up your preferences and notification settings',
    ],
    forWho: 'both',
  },
  {
    id: 2,
    icon: Search,
    title: 'Find the Right Match',
    shortDescription: 'Browse jobs or discover talented freelancers.',
    fullDescription: 'Our smart matching algorithm helps you find the perfect fit for your needs, whether you\'re looking for work or talent.',
    details: [
      'Use advanced filters to narrow down your search',
      'View detailed profiles and portfolios',
      'Check ratings, reviews, and work history',
      'Save favorites for later review',
    ],
    forWho: 'both',
  },
  {
    id: 3,
    icon: Briefcase,
    title: 'Post or Apply',
    shortDescription: 'Post your project or submit proposals.',
    fullDescription: 'Clients can post detailed job listings while freelancers can submit tailored proposals to showcase their skills.',
    details: [
      'Clients: Create detailed job posts with requirements',
      'Set your budget range and deadline',
      'Freelancers: Submit customized proposals',
      'Highlight relevant experience and portfolio',
    ],
    forWho: 'both',
  },
  {
    id: 4,
    icon: MessageSquare,
    title: 'Communicate & Collaborate',
    shortDescription: 'Use our built-in chat for seamless communication.',
    fullDescription: 'Stay connected throughout the project with real-time messaging, file sharing, and video calls.',
    details: [
      'Real-time chat with read receipts',
      'Share files and documents securely',
      'Schedule video calls for discussions',
      'Keep all project communication in one place',
    ],
    forWho: 'both',
  },
  {
    id: 5,
    icon: CheckCircle2,
    title: 'Complete the Work',
    shortDescription: 'Deliver quality work and meet milestones.',
    fullDescription: 'Track progress, meet deadlines, and deliver exceptional results with our project management tools.',
    details: [
      'Break projects into manageable milestones',
      'Track progress with visual indicators',
      'Submit work for review and approval',
      'Request revisions if needed',
    ],
    forWho: 'both',
  },
  {
    id: 6,
    icon: DollarSign,
    title: 'Get Paid Securely',
    shortDescription: 'Secure escrow payments protect both parties.',
    fullDescription: 'Our secure payment system ensures freelancers get paid on time and clients\' funds are protected until work is approved.',
    details: [
      'Funds held securely in escrow',
      'Automatic release upon work approval',
      'Multiple payment methods supported',
      'Low transaction fees',
    ],
    forWho: 'both',
  },
];

export default function HowItWorks() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);
  const [showSignupPrompt, setShowSignupPrompt] = useState(false);

  const handleStepClick = (step: Step) => {
    if (!isAuthenticated) {
      setShowSignupPrompt(true);
      return;
    }
    setSelectedStep(step);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="border-b border-border bg-muted/30 py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              How WorkHub Works
            </h1>
            <p className="text-muted-foreground text-lg">
              From signup to payment, we make connecting talent with opportunity simple and secure.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-border" />
                )}
                
                <Card 
                  className="mb-6 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => handleStepClick(step)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-6">
                      <div className="shrink-0 relative z-10">
                        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                          <step.icon className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-medium text-primary">Step {step.id}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {step.shortDescription}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of professionals already using WorkHub.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="lg" onClick={() => navigate('/register')}>
                Create Free Account
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/jobs')}>
                Browse Jobs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Step Detail Modal */}
      <Dialog open={!!selectedStep} onOpenChange={(open) => !open && setSelectedStep(null)}>
        <DialogContent className="max-w-lg">
          {selectedStep && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <selectedStep.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-primary">Step {selectedStep.id}</p>
                    <DialogTitle className="text-lg">{selectedStep.title}</DialogTitle>
                  </div>
                </div>
                <DialogDescription className="text-left">
                  {selectedStep.fullDescription}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 mt-4">
                <div>
                  <h4 className="font-semibold mb-3">What you'll do:</h4>
                  <ul className="space-y-2">
                    {selectedStep.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex gap-3 pt-4 border-t">
                  <Button variant="hero" className="flex-1" onClick={() => {
                    setSelectedStep(null);
                    navigate('/register');
                  }}>
                    Get Started
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedStep(null)}>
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
            <DialogTitle>Sign Up to Learn More</DialogTitle>
            <DialogDescription>
              Create an account to access detailed information about each step and start your journey.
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
