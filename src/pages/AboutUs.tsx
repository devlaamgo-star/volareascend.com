import { Button } from '@/components/ui/button';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { 
  Heart,
  Shield,
  Users,
  Award,
  Globe,
  TrendingUp,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  Target,
  Lightbulb,
  BookOpen,
  Headphones
} from 'lucide-react';

const AboutUs = () => {
  const stats = [
    { number: '2M+', label: 'Pet Consultations', description: 'Completed successfully' },
    { number: '50K+', label: 'Happy Pet Owners', description: 'Trust our platform' },
    { number: '2,500+', label: 'Licensed Veterinarians', description: 'In our network' },
    { number: '4.9★', label: 'Average Rating', description: 'Customer satisfaction' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We believe every pet deserves loving, professional care regardless of location or time constraints.'
    },
    {
      icon: Shield,
      title: 'Trust & Safety',
      description: 'All our veterinarians are licensed professionals who undergo rigorous background checks and verification.'
    },
    {
      icon: Users,
      title: 'Accessibility',
      description: 'Making quality veterinary care accessible to pet owners everywhere, especially in underserved areas.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Continuously improving pet healthcare through technology and evidence-based veterinary medicine.'
    },
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Veterinary Officer',
      credentials: 'DVM, DACVIM',
      experience: '15+ years in emergency veterinary medicine',
      description: 'Led the development of our clinical protocols and quality assurance programs.'
    },
    {
      name: 'Michael Rodriguez',
      role: 'CEO & Co-Founder',
      credentials: 'MBA, Former McKinsey Consultant',
      experience: '10+ years in healthcare technology',
      description: 'Passionate about making healthcare more accessible through innovative technology solutions.'
    },
    {
      name: 'Dr. Jennifer Park',
      role: 'Head of Veterinary Education',
      credentials: 'DVM, PhD in Veterinary Medicine',
      experience: '12+ years in veterinary education',
      description: 'Develops continuing education programs and maintains clinical excellence standards.'
    },
    {
      name: 'David Chen',
      role: 'Chief Technology Officer',
      credentials: 'MS Computer Science, Stanford',
      experience: '15+ years in software engineering',
      description: 'Builds secure, scalable technology infrastructure for seamless veterinary consultations.'
    },
  ];

  const milestones = [
    {
      year: '2019',
      title: 'Company Founded',
      description: 'Started with a mission to make veterinary care more accessible through technology.'
    },
    {
      year: '2020',
      title: 'First 10,000 Consultations',
      description: 'Reached our first major milestone during the pandemic when pet owners needed care most.'
    },
    {
      year: '2021',
      title: 'Nationwide Expansion',
      description: 'Expanded to all 50 states with 500+ licensed veterinarians on our platform.'
    },
    {
      year: '2022',
      title: '1 Million Consultations',
      description: 'Celebrated serving over 1 million pet consultations and 25,000 happy families.'
    },
    {
      year: '2023',
      title: 'International Launch',
      description: 'Expanded internationally to Canada and began development for European markets.'
    },
    {
      year: '2024',
      title: '2 Million+ Consultations',
      description: 'Reached over 2 million consultations with 2,500+ veterinarians serving 50,000+ families.'
    },
  ];

  const awards = [
    {
      title: 'Best Telehealth Platform',
      organization: 'American Veterinary Medical Association',
      year: '2023'
    },
    {
      title: 'Innovation in Pet Care',
      organization: 'Pet Industry Innovation Awards',
      year: '2023'
    },
    {
      title: 'Top Startup to Watch',
      organization: 'TechCrunch',
      year: '2022'
    },
    {
      title: 'Excellence in Customer Service',
      organization: 'Customer Service Institute',
      year: '2024'
    },
  ];

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <Badge variant="secondary" className="mx-auto">
              <Heart className="w-4 h-4 mr-2" />
              Our Story
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Revolutionizing pet healthcare{' '}
              <span className="text-gradient-primary">one consultation at a time</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              We started VolarPet's with a simple belief: every pet deserves access to quality 
              veterinary care, regardless of location, time, or circumstances. Today, we're the 
              leading telehealth platform connecting pet owners with licensed veterinarians.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="hero" 
                size="lg" 
                className="shadow-large hover-scale"
                onClick={() => navigate('/join-us')}
              >
                <Users className="w-5 h-5 mr-2" />
                Join Our Mission
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => {
                  const element = document.getElementById('leadership-team');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Meet Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Making a <span className="text-gradient-secondary">real impact</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our numbers tell the story of millions of pets receiving better care through our platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-0 bg-card/50 backdrop-blur-sm hover:shadow-medium transition-smooth">
                <CardHeader>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <CardTitle className="text-xl">{stat.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{stat.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Target className="w-4 h-4 mr-2" />
                  Our Mission
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold">
                  Making quality veterinary care{' '}
                  <span className="text-gradient-primary">accessible to all</span>
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  We're on a mission to break down barriers between pet owners and veterinary care. 
                  Through innovative technology and a network of compassionate professionals, we're 
                  making it possible for every pet to receive the care they deserve, when they need it most.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Increase Access</h3>
                    <p className="text-muted-foreground">Serve pet owners in rural and underserved areas</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Reduce Barriers</h3>
                    <p className="text-muted-foreground">Eliminate travel time, waiting rooms, and scheduling conflicts</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Improve Outcomes</h3>
                    <p className="text-muted-foreground">Enable early intervention and continuous care monitoring</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="p-6 gradient-hero text-primary-foreground">
                <Globe className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">Global Vision</h3>
                <p className="text-primary-foreground/90 text-sm">
                  Expanding access to quality veterinary care worldwide through technology innovation.
                </p>
              </Card>
              <Card className="p-6 gradient-secondary text-secondary-foreground">
                <Clock className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">24/7 Care</h3>
                <p className="text-secondary-foreground/90 text-sm">
                  Providing round-the-clock access to professional veterinary guidance and support.
                </p>
              </Card>
              <Card className="p-6 gradient-care text-secondary-foreground">
                <Award className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">Excellence</h3>
                <p className="text-secondary-foreground/90 text-sm">
                  Maintaining the highest standards of veterinary care and customer service.
                </p>
              </Card>
              <Card className="p-6 gradient-trust text-primary-foreground">
                <TrendingUp className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">Innovation</h3>
                <p className="text-primary-foreground/90 text-sm">
                  Continuously advancing pet healthcare through cutting-edge technology solutions.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-gradient-care">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-secondary-foreground">
              Our core values
            </h2>
            <p className="text-xl text-secondary-foreground/80 max-w-2xl mx-auto">
              These principles guide everything we do, from product development to customer service.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center bg-card/90 backdrop-blur-sm border-0">
                <CardHeader>
                  <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="leadership-team" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Meet our <span className="text-gradient-primary">leadership team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our diverse team combines deep veterinary expertise with technology innovation 
              to deliver the best possible experience for pet owners and veterinarians.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="group hover:shadow-large transition-smooth">
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 gradient-secondary rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:shadow-glow transition-smooth">
                      <Users className="w-8 h-8 text-secondary-foreground" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl">{member.name}</CardTitle>
                      <CardDescription className="text-base font-medium text-primary">{member.role}</CardDescription>
                      <p className="text-sm text-muted-foreground mt-1">{member.credentials}</p>
                      <p className="text-sm text-muted-foreground">{member.experience}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Our <span className="text-gradient-secondary">journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From startup to industry leader, here are the key milestones in our mission to transform pet healthcare.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-primary rounded-full"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className={`flex items-center ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <Card className="inline-block p-6 max-w-md hover:shadow-medium transition-smooth">
                        <div className="space-y-2">
                          <Badge variant="outline" className="w-fit">{milestone.year}</Badge>
                          <h3 className="text-xl font-semibold">{milestone.title}</h3>
                          <p className="text-muted-foreground">{milestone.description}</p>
                        </div>
                      </Card>
                    </div>
                    <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center z-10 flex-shrink-0">
                      <Star className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <div className="flex-1"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Recognition & <span className="text-gradient-primary">awards</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're honored to be recognized by industry leaders for our innovation and commitment to pet healthcare.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, index) => (
              <Card key={index} className="text-center group hover:shadow-medium transition-smooth">
                <CardHeader>
                  <div className="w-12 h-12 gradient-trust rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-smooth">
                    <Award className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{award.title}</CardTitle>
                  <CardDescription>{award.organization}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary">{award.year}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-hero">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground">
              Join us in transforming pet healthcare
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Whether you're a pet owner seeking better care or a veterinarian looking to expand your practice, 
              we'd love to have you as part of our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/start-your-journey">
                <Button variant="secondary" size="lg" className="shadow-large">
                  <Heart className="w-5 h-5 mr-2" />
                  Start Your Journey
                </Button>
              </Link>
              <Link to="/learn-more-about-us">
                <Button variant="outline" size="lg" className="border-primary-foreground hover:bg-primary-foreground hover:text-primary" style={{ color: '#0e9aa4' }}>
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
