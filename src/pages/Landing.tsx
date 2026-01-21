import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { 
  Briefcase, 
  Users, 
  Shield, 
  Zap, 
  Star, 
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageSquare,
  DollarSign
} from 'lucide-react';

const stats = [
  { value: '50K+', label: 'Active Freelancers' },
  { value: '120K+', label: 'Jobs Posted' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '$2M+', label: 'Paid to Freelancers' },
];

const features = [
  {
    icon: Users,
    title: 'Verified Talent',
    description: 'Every freelancer is vetted and verified to ensure quality work.',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Your payments are protected with our secure escrow system.',
  },
  {
    icon: MessageSquare,
    title: 'Real-time Chat',
    description: 'Communicate directly with freelancers through our platform.',
  },
  {
    icon: Zap,
    title: 'Fast Matching',
    description: 'Our AI matches you with the perfect freelancer in seconds.',
  },
];

const categories = [
  { name: 'Web Development', jobs: 2340, icon: '💻' },
  { name: 'Mobile Apps', jobs: 1256, icon: '📱' },
  { name: 'UI/UX Design', jobs: 987, icon: '🎨' },
  { name: 'Content Writing', jobs: 1543, icon: '✍️' },
  { name: 'Data Science', jobs: 678, icon: '📊' },
  { name: 'Video Editing', jobs: 432, icon: '🎬' },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Startup Founder',
    content: 'WorkHub helped us find an amazing developer who delivered our MVP in just 3 weeks. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Freelance Designer',
    content: 'As a freelancer, WorkHub has been a game-changer. The clients are professional and payments are always on time.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    content: 'We\'ve hired multiple freelancers through WorkHub and the quality has been consistently excellent.',
    rating: 5,
  },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6 animate-fade-in">
              <Star className="h-4 w-4" />
              Trusted by 50,000+ professionals
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              Find the perfect{' '}
              <span className="text-primary">talent</span>{' '}
              for your next project
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in">
              Connect with top freelancers, manage projects seamlessly, and 
              get work done faster with WorkHub's powerful platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
              <Button variant="hero" size="xl" onClick={() => navigate('/register')}>
                Start Hiring
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button variant="hero-outline" size="xl" onClick={() => navigate('/register?type=freelancer')}>
                Become a Freelancer
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why choose WorkHub?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide everything you need to hire freelancers and manage projects effectively.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Browse by category
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore thousands of jobs across different categories
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category, index) => (
              <Link
                key={index}
                to="/jobs"
                className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all group"
              >
                <span className="text-3xl">{category.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{category.jobs} jobs available</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              What our users say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-card border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-foreground mb-6">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold">
                      {testimonial.name[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl gradient-hero p-12 md:p-16 text-center">
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to get started?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of businesses and freelancers who are already using WorkHub.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="glass" size="xl" onClick={() => navigate('/register')}>
                  Create Free Account
                </Button>
                <Button variant="glass" size="lg" onClick={() => navigate('/jobs')}>
                  Browse Jobs
                </Button>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Briefcase className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-display text-lg font-bold">WorkHub</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting talent with opportunity worldwide.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Clients</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/jobs" className="hover:text-foreground">Post a Job</Link></li>
                <li><Link to="/freelancers" className="hover:text-foreground">Find Talent</Link></li>
                <li><Link to="/enterprise" className="hover:text-foreground">Enterprise</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Freelancers</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/jobs" className="hover:text-foreground">Find Work</Link></li>
                <li><Link to="/register" className="hover:text-foreground">Create Profile</Link></li>
                <li><Link to="/resources" className="hover:text-foreground">Resources</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/about" className="hover:text-foreground">About</Link></li>
                <li><Link to="/careers" className="hover:text-foreground">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 WorkHub. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
              <Link to="/terms" className="hover:text-foreground">Terms</Link>
              <Link to="/cookies" className="hover:text-foreground">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
