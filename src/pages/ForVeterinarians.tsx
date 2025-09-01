import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { Link } from 'react-router-dom';
import { 
  Laptop, 
  DollarSign, 
  Clock, 
  Users, 
  Star,
  Shield,
  Briefcase,
  TrendingUp,
  Calendar,
  Heart,
  CheckCircle,
  ArrowRight,
  Award,
  FileText,
  Headphones,
  Globe
} from 'lucide-react';
import vetProfessional from '@/assets/vet-professional.jpg';

const ForVeterinarians = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Higher Earnings',
      description: 'Earn $75-150 per hour with flexible scheduling that fits your lifestyle.',
      highlight: '$75-150/hr'
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Work when you want, from wherever you want. Set your own hours and availability.',
      highlight: '24/7 Flexibility'
    },
    {
      icon: Users,
      title: 'Growing Patient Base',
      description: 'Access to thousands of pet owners seeking quality veterinary care.',
      highlight: '50K+ Pet Owners'
    },
    {
      icon: Laptop,
      title: 'Work From Anywhere',
      description: 'Practice telemedicine from your home, office, or anywhere with internet.',
      highlight: 'Remote Practice'
    },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Professional Liability Coverage',
      description: 'We provide comprehensive malpractice insurance for all consultations.'
    },
    {
      icon: FileText,
      title: 'Digital Health Records',
      description: 'Advanced EMR system to manage patient records and consultation history.'
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'AI-powered scheduling that matches you with the right cases.'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Dedicated support team to help with technical and administrative needs.'
    },
    {
      icon: Award,
      title: 'Continuing Education',
      description: 'Free access to CE courses and professional development resources.'
    },
    {
      icon: Globe,
      title: 'Multi-State Licensing',
      description: 'Assistance with obtaining licenses in multiple states to expand your reach.'
    },
  ];

  const earnings = [
    {
      title: 'Video Consultations',
      rate: '$85/hour',
      time: '15-30 min sessions',
      monthly: '$8,500-12,000'
    },
    {
      title: 'Chat Consultations', 
      rate: '$45/hour',
      time: 'Quick responses',
      monthly: '$3,200-5,500'
    },
    {
      title: 'Emergency Calls',
      rate: '$125/hour',
      time: 'After-hours premium',
      monthly: '$5,000-8,000'
    },
  ];

  const requirements = [
    'DVM degree from accredited veterinary school',
    'Current veterinary license in good standing',
    'Minimum 2 years of clinical experience',
    'Reliable high-speed internet connection',
    'Professional demeanor and communication skills',
    'Malpractice insurance (we can provide)',
  ];

  const stats = [
    { number: '2,500+', label: 'Active Veterinarians' },
    { number: '500K+', label: 'Consultations Completed' },
    { number: '$95', label: 'Average Hourly Rate' },
    { number: '4.9★', label: 'Vet Satisfaction Rating' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Briefcase className="w-4 h-4 mr-2" />
                  For Veterinary Professionals
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Practice veterinary medicine{' '}
                  <span className="text-gradient-primary">on your terms</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Join thousands of veterinarians earning more while enjoying flexible schedules 
                  through our comprehensive telehealth platform.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="lg" className="shadow-large" asChild>
                  <Link to="/apply-veterinarian">
                    <Briefcase className="w-5 h-5 mr-2" />
                    Join Our Platform
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/schedule-info-call">
                    <Calendar className="w-5 h-5 mr-2" />
                    Schedule Demo
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src={vetProfessional}
                alt="Professional veterinarian using telemedicine"
                className="rounded-2xl shadow-large"
              />
              <div className="absolute -bottom-6 -right-6 bg-card p-4 rounded-xl shadow-medium border">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 gradient-secondary rounded-xl flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <div className="font-semibold">Earn More</div>
                    <div className="text-sm text-muted-foreground">$75-150/hour</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why veterinarians choose <span className="text-gradient-primary">VolarPet's</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transform your veterinary career with our industry-leading telehealth platform 
              designed by veterinarians, for veterinarians.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center border-0 bg-card/50 backdrop-blur-sm hover:shadow-medium transition-smooth group">
                <CardHeader>
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-smooth">
                    <benefit.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  <div className="text-2xl font-bold text-secondary mb-2">{benefit.highlight}</div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{benefit.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Earnings Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Maximize your <span className="text-gradient-secondary">earning potential</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our veterinarians earn significantly more than traditional practice while enjoying 
              complete schedule flexibility.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {earnings.map((earning, index) => (
              <Card key={index} className="text-center group hover:shadow-large transition-smooth">
                <CardHeader>
                  <CardTitle className="text-xl">{earning.title}</CardTitle>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-primary">{earning.rate}</div>
                    <CardDescription>{earning.time}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-accent/50 rounded-lg">
                    <div className="text-sm text-muted-foreground mb-1">Monthly Potential</div>
                    <div className="text-xl font-bold text-secondary">{earning.monthly}</div>
                  </div>
                  <Button variant="outline" className="w-full group-hover:shadow-medium transition-smooth" asChild>
                    <Link to="/apply-veterinarian">
                      Learn More
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 p-6 bg-gradient-care rounded-2xl">
            <h3 className="text-2xl font-bold text-secondary-foreground mb-2">
              Average VolarPet's veterinarian earns
            </h3>
            <div className="text-5xl font-bold text-secondary-foreground mb-4">$156,000</div>
            <p className="text-secondary-foreground/80">
              annually with part-time hours (based on 20 hours/week)
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything you need to <span className="text-gradient-primary">succeed</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 bg-card/50 backdrop-blur-sm hover:shadow-medium transition-smooth">
                <CardHeader>
                  <div className="w-12 h-12 gradient-secondary rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Join our network of <span className="text-gradient-primary">elite veterinarians</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                We maintain the highest standards to ensure quality care for pet owners and 
                professional satisfaction for our veterinarians.
              </p>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold mb-4">Requirements:</h3>
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" />
                    <span>{requirement}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Card className="p-6 gradient-hero text-primary-foreground">
                <div className="flex items-center space-x-4 mb-4">
                  <Award className="w-8 h-8" />
                  <div>
                    <h3 className="text-xl font-bold">Fast Application Process</h3>
                    <p className="text-primary-foreground/80">Get approved in 48-72 hours</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Online application (10 minutes)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">License verification</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Platform training & onboarding</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Start earning immediately</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-secondary border-2">
                <div className="flex items-center space-x-4 mb-4">
                  <TrendingUp className="w-8 h-8 text-secondary" />
                  <div>
                    <h3 className="text-xl font-bold">Success Support</h3>
                    <p className="text-muted-foreground">We're invested in your success</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Dedicated account manager</span>
                    <CheckCircle className="w-4 h-4 text-accent-green" />
                  </div>
                  <div className="flex justify-between">
                    <span>Marketing support</span>
                    <CheckCircle className="w-4 h-4 text-accent-green" />
                  </div>
                  <div className="flex justify-between">
                    <span>Technical assistance</span>
                    <CheckCircle className="w-4 h-4 text-accent-green" />
                  </div>
                  <div className="flex justify-between">
                    <span>Performance analytics</span>
                    <CheckCircle className="w-4 h-4 text-accent-green" />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gradient-trust">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-primary-foreground">
              What our veterinarians are saying
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card/90 backdrop-blur-sm border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Dr. Sarah Mitchell</CardTitle>
                    <CardDescription>Emergency Veterinarian</CardDescription>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  "VetCare Pro has completely transformed my work-life balance. I earn more working 
                  part-time from home than I did in traditional practice."
                </p>
                <Badge variant="outline">Emergency Medicine</Badge>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Dr. Michael Rodriguez</CardTitle>
                    <CardDescription>Small Animal Practitioner</CardDescription>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  "The platform is incredibly user-friendly and the support team is outstanding. 
                  I can focus on what I love - helping animals."
                </p>
                <Badge variant="outline">General Practice</Badge>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Dr. Jennifer Park</CardTitle>
                    <CardDescription>Feline Specialist</CardDescription>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  "Being able to help pet owners across multiple states has expanded my practice 
                  beyond anything I imagined possible."
                </p>
                <Badge variant="outline">Feline Medicine</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-secondary rounded-3xl p-8 lg:p-12 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground">
                Ready to transform your veterinary career?
              </h2>
              <p className="text-xl text-secondary-foreground/90">
                Join thousands of veterinarians who have already discovered the freedom and 
                earning potential of telemedicine.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/apply-veterinarian">
                  <Button variant="hero" size="lg" className="shadow-large">
                    <Briefcase className="w-5 h-5 mr-2" />
                    Apply Now - Free
                  </Button>
                </Link>
                <Link to="/schedule-info-call">
                  <Button variant="ghost" size="lg" className="text-secondary-foreground hover:bg-secondary-foreground/10">
                    Schedule Information Call
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-secondary-foreground/70">
                No application fees • Fast approval process • Start earning in 48-72 hours
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ForVeterinarians;
