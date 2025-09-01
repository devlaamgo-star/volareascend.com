import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Smartphone,
  Calendar,
  Video,
  FileText,
  Clock,
  Shield,
  Heart,
  Star,
  CheckCircle,
  ArrowRight,
  Download,
  UserPlus,
  CreditCard,
  Pill,
  MessageCircle,
  Phone
} from 'lucide-react';

const HowItWorks = () => {
  const navigate = useNavigate();
  const steps = [
    {
      step: '01',
      title: 'Download & Sign Up',
      description: 'Get our free app or use our website to create your account in under 2 minutes.',
      icon: Smartphone,
      details: [
        'Available on iOS, Android, and web',
        'Quick registration process',
        'Secure account verification',
        'Add your pet\'s basic information'
      ]
    },
    {
      step: '02', 
      title: 'Choose Your Service',
      description: 'Select from video consultations, chat support, or phone calls based on your needs.',
      icon: Calendar,
      details: [
        'Video consultations for comprehensive care',
        'Chat for quick questions and follow-ups',
        'Phone calls for urgent matters',
        'Emergency services available 24/7'
      ]
    },
    {
      step: '03',
      title: 'Connect with a Vet',
      description: 'Get matched with a licensed veterinarian who specializes in your pet\'s needs.',
      icon: Video,
      details: [
        'Browse vet profiles and specializations',
        'Read reviews from other pet owners',
        'Choose based on availability and expertise',
        'Instant or scheduled appointments'
      ]
    },
    {
      step: '04',
      title: 'Get Expert Care',
      description: 'Receive professional diagnosis, treatment plans, and prescriptions as needed.',
      icon: FileText,
      details: [
        'Comprehensive health assessment',
        'Professional treatment recommendations',
        'Digital prescriptions when needed',
        'Follow-up care and support'
      ]
    }
  ];

  const consultationTypes = [
    {
      icon: Video,
      title: 'Video Consultations',
      duration: '15-30 minutes',
      price: '$49',
      description: 'Face-to-face consultations for comprehensive care and visual examination.',
      features: [
        'HD video quality',
        'Screen sharing capabilities',
        'Real-time pet examination',
        'Treatment plan discussion'
      ],
      bestFor: 'New symptoms, behavioral issues, follow-up visits'
    },
    {
      icon: MessageCircle,
      title: 'Chat Consultations',
      duration: 'Real-time',
      price: '$29',
      description: 'Quick text-based consultations with photo sharing for minor concerns.',
      features: [
        'Instant messaging',
        'Photo and video sharing',
        'Quick response time',
        'Perfect for follow-ups'
      ],
      bestFor: 'Quick questions, minor concerns, medication queries'
    },
    {
      icon: Phone,
      title: 'Phone Consultations',
      duration: '15-20 minutes',
      price: '$39',
      description: 'Traditional phone calls when video isn\'t convenient or necessary.',
      features: [
        'Crystal clear audio',
        'Call recording available',
        'No video required',
        'Great for urgent matters'
      ],
      bestFor: 'Urgent concerns, medication questions, behavioral advice'
    }
  ];

  const features = [
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Get veterinary care any time of day or night, including weekends and holidays.'
    },
    {
      icon: Shield,
      title: 'Licensed Professionals',
      description: 'All veterinarians are licensed, experienced, and undergo rigorous background checks.'
    },
    {
      icon: Heart,
      title: 'Personalized Care',
      description: 'Receive tailored treatment plans based on your pet\'s specific needs and history.'
    },
    {
      icon: FileText,
      title: 'Digital Records',
      description: 'All consultations and health records are securely stored and easily accessible.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <Badge variant="secondary" className="mx-auto">
              <Star className="w-4 h-4 mr-2" />
              Simple Process, Professional Care
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              How <span className="text-gradient-primary">VolarPet's</span> works
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Getting professional veterinary care for your pet has never been easier. 
              Our streamlined process connects you with licensed veterinarians in minutes, not days.
            </p>
            <div className="flex justify-center">
              <Link to="/get-started">
                <Button variant="hero" size="lg" className="shadow-large">
                  <Download className="w-5 h-5 mr-2" />
                  Get Started Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Steps */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Get veterinary care in <span className="text-gradient-secondary">4 simple steps</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From download to diagnosis, our process is designed to be quick, easy, and stress-free for both you and your pet.
            </p>
          </div>

          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary-foreground">{step.step}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold">{step.title}</h3>
                      <p className="text-lg text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {step.details.map((detail, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <Card className="p-8 border-0 bg-card/50 backdrop-blur-sm hover:shadow-large transition-smooth group">
                    <div className="text-center space-y-6">
                      <div className="w-24 h-24 gradient-secondary rounded-3xl flex items-center justify-center mx-auto group-hover:shadow-glow transition-smooth">
                        <step.icon className="w-12 h-12 text-secondary-foreground" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xl font-semibold">Step {step.step}</h4>
                        <p className="text-muted-foreground">{step.title}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Choose the right <span className="text-gradient-primary">consultation type</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We offer multiple ways to connect with veterinarians, so you can choose the format that works best for your situation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {consultationTypes.map((type, index) => (
              <Card key={index} className="group hover:shadow-large transition-smooth">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-smooth">
                    <type.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{type.title}</CardTitle>
                  <div className="space-y-1">
                    <div className="text-3xl font-bold text-primary">{type.price}</div>
                    <CardDescription>{type.duration}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-center text-muted-foreground">{type.description}</p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Features:</h4>
                    {type.features.map((feature, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-accent-green flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-accent/50 rounded-lg">
                    <div className="text-xs font-semibold text-muted-foreground mb-1">BEST FOR:</div>
                    <div className="text-sm">{type.bestFor}</div>
                  </div>

                  <Button variant="hero" className="w-full group-hover:shadow-medium transition-smooth" asChild>
                    <Link to={type.title === 'Video Consultations' ? '/video-consultation' : 
                              type.title === 'Chat Consultations' ? '/chat-consultation' : 
                              '/phone-consultation'}>
                      Start {type.title.split(' ')[0]} Now
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gradient-care">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-secondary-foreground">
              Why pet owners trust VolarPet's
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center bg-card/90 backdrop-blur-sm border-0">
                <CardHeader>
                  <div className="w-14 h-14 gradient-trust rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-primary-foreground" />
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

      {/* Process Timeline */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              From concern to <span className="text-gradient-primary">care in minutes</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-primary rounded-full"></div>
              
              <div className="space-y-12">
                <div className="flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <h3 className="text-xl font-semibold">Pet shows symptoms</h3>
                    <p className="text-muted-foreground">Notice something concerning about your pet's health or behavior</p>
                  </div>
                  <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center z-10">
                    <Heart className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div className="flex-1 pl-8">
                    <div className="text-sm text-muted-foreground">0 minutes</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <div className="text-sm text-muted-foreground">2 minutes</div>
                  </div>
                  <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center z-10">
                    <UserPlus className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1 pl-8">
                    <h3 className="text-xl font-semibold">Open VolarPet's</h3>
                    <p className="text-muted-foreground">Create account or log in, select consultation type</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <h3 className="text-xl font-semibold">Choose & pay</h3>
                    <p className="text-muted-foreground">Select your veterinarian and payment method</p>
                  </div>
                  <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center z-10">
                    <CreditCard className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div className="flex-1 pl-8">
                    <div className="text-sm text-muted-foreground">3 minutes</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <div className="text-sm text-muted-foreground">5 minutes</div>
                  </div>
                  <div className="w-12 h-12 gradient-trust rounded-full flex items-center justify-center z-10">
                    <Video className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1 pl-8">
                    <h3 className="text-xl font-semibold">Connect with vet</h3>
                    <p className="text-muted-foreground">Start your consultation with a licensed veterinarian</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <h3 className="text-xl font-semibold">Get treatment plan</h3>
                    <p className="text-muted-foreground">Receive diagnosis, treatment recommendations, and prescriptions</p>
                  </div>
                  <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center z-10">
                    <Pill className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div className="flex-1 pl-8">
                    <div className="text-sm text-muted-foreground">30 minutes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-hero">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground">
              Ready to give your pet the care they deserve?
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Join thousands of pet owners who've discovered the convenience and quality of VolarPet's telehealth services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="secondary" 
                size="lg" 
                className="shadow-large"
                onClick={() => navigate('/book-consultation')}
              >
                <Video className="w-5 h-5 mr-2" />
                Start First Consultation
              </Button>
              <Link to="/coming-soon">
                <Button variant="hero" size="lg" className="shadow-large">
                  Download Mobile App
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            <p className="text-sm text-primary-foreground/70">
              No subscription required • Licensed veterinarians • Available 24/7
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
