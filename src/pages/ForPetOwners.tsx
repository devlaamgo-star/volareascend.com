import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { 
  Video, 
  Clock, 
  Heart, 
  Shield, 
  Pill,
  FileText,
  Phone,
  MessageCircle,
  Calendar,
  Star,
  CheckCircle,
  ArrowRight,
  Smartphone,
  CreditCard,
  Truck
} from 'lucide-react';
import petOwnerConsultation from '@/assets/pet-owner-consultation.jpg';
import happyPets from '@/assets/happy-pets.jpg';

const ForPetOwners = () => {
  const navigate = useNavigate();
  const services = [
    {
      icon: Video,
      title: 'Video Consultations',
      description: 'Face-to-face consultations with licensed veterinarians via secure video calls.',
      features: ['HD video quality', 'Screen recording', 'Multi-device support']
    },
    {
      icon: MessageCircle,
      title: 'Chat Support',
      description: 'Quick text-based consultations for non-emergency questions and follow-ups.',
      features: ['Instant messaging', 'Photo sharing', '24/7 availability']
    },
    {
      icon: Phone,
      title: 'Phone Consultations',
      description: 'Traditional phone calls when video isn\'t convenient or necessary.',
      features: ['Crystal clear audio', 'Call recording', 'Flexible scheduling']
    },
    {
      icon: Pill,
      title: 'Prescription Services',
      description: 'Get prescriptions digitally and have medications delivered to your door.',
      features: ['Digital prescriptions', 'Home delivery', 'Pharmacy network']
    },
    {
      icon: FileText,
      title: 'Health Records',
      description: 'Secure digital health records for all your pets in one convenient place.',
      features: ['Vaccination tracking', 'Medical history', 'Lab results']
    },
    {
      icon: Calendar,
      title: 'Preventive Care',
      description: 'Schedule regular check-ups and receive reminders for important care.',
      features: ['Wellness plans', 'Vaccination reminders', 'Health monitoring']
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Save Time',
      description: 'No more waiting rooms or travel time. Get care from home in minutes.'
    },
    {
      icon: CreditCard,
      title: 'Save Money',
      description: 'Competitive pricing with transparent fees. No hidden costs or surprises.'
    },
    {
      icon: Shield,
      title: 'Licensed Vets',
      description: 'All veterinarians are licensed professionals with years of experience.'
    },
    {
      icon: Heart,
      title: 'Stress-Free',
      description: 'Keep your pets comfortable at home while getting professional care.'
    },
  ];

  const pricing = [
    {
      type: 'Video Consultation',
      price: '$49',
      duration: '15-30 minutes',
      features: [
        'Licensed veterinarian',
        'Treatment recommendations', 
        'Prescription if needed',
        'Follow-up support'
      ]
    },
    {
      type: 'Chat Consultation',
      price: '$29',
      duration: 'Real-time chat',
      features: [
        'Quick questions',
        'Photo sharing',
        'Basic guidance',
        'Referral if needed'
      ]
    },
    {
      type: 'Phone Consultation',
      price: '$39',
      duration: '15-20 minutes',
      features: [
        'Voice consultation',
        'Medical advice',
        'Treatment plan',
        'Prescription services'
      ]
    },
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
                  <Heart className="w-4 h-4 mr-2" />
                  For Pet Parents
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Professional pet care{' '}
                  <span className="text-gradient-primary">from home</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Skip the clinic visit. Connect with licensed veterinarians instantly through 
                  video, chat, or phone consultations. Your pet gets expert care without the stress.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="lg" className="shadow-large" asChild>
                  <Link to="/video-consultation">
                    <Video className="w-5 h-5 mr-2" />
                    Start Video Consultation
                  </Link>
                </Button>
                <Button variant="care" size="lg" asChild>
                  <Link to="/chat-consultation">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat with a Vet
                  </Link>
                </Button>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-primary"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-secondary"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-trust"></div>
                  </div>
                  <span className="text-sm text-muted-foreground">50K+ happy pet owners</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-secondary text-secondary" />
                  <Star className="w-4 h-4 fill-secondary text-secondary" />
                  <Star className="w-4 h-4 fill-secondary text-secondary" />
                  <Star className="w-4 h-4 fill-secondary text-secondary" />
                  <Star className="w-4 h-4 fill-secondary text-secondary" />
                  <span className="text-sm text-muted-foreground ml-2">4.9/5 rating</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src={petOwnerConsultation}
                alt="Pet owner having video consultation"
                className="rounded-2xl shadow-large"
              />
              <div className="absolute -top-6 -right-6 bg-card p-4 rounded-xl shadow-medium border">
                <div className="text-center space-y-1">
                  <div className="text-2xl font-bold text-primary">$49</div>
                  <div className="text-xs text-muted-foreground">Starting price</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Complete <span className="text-gradient-primary">veterinary services</span> at your fingertips
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From routine check-ups to urgent care, we provide comprehensive veterinary services 
              through multiple consultation methods.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 bg-card/50 backdrop-blur-sm hover:shadow-medium transition-smooth group">
                <CardHeader>
                  <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:shadow-glow transition-smooth">
                    <service.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-accent-green" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why pet owners <span className="text-gradient-secondary">love VolarPet's</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 gradient-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <img
                src={happyPets}
                alt="Happy healthy pets"
                className="rounded-2xl shadow-large"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 bg-card/90 backdrop-blur-sm p-4 rounded-xl">
                <div className="flex items-center space-x-3">
                  <Heart className="w-6 h-6 text-secondary" />
                  <div>
                    <div className="font-semibold">Happy & Healthy</div>
                    <div className="text-sm text-muted-foreground">Pets love staying home</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4 bg-gradient-care">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-secondary-foreground">
              Transparent pricing, no surprises
            </h2>
            <p className="text-xl text-secondary-foreground/80 max-w-2xl mx-auto">
              Choose the consultation type that works best for you and your pet. All prices include professional veterinary advice.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <Card key={index} className="bg-card/90 backdrop-blur-sm border-0 text-center group hover:shadow-large transition-smooth">
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.type}</CardTitle>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-primary">{plan.price}</div>
                    <CardDescription>{plan.duration}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3 text-left">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-accent-green flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="hero" 
                    className="w-full group-hover:shadow-glow transition-smooth"
                  >
                    Choose {plan.type.split(' ')[0]}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-secondary-foreground/80 mb-4">
              All consultations include follow-up support and digital health records
            </p>
            <Link to="/pricing">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Transparent pricing, no surprises
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Getting started is <span className="text-gradient-primary">simple</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto">
                <Smartphone className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold">1. Download App</h3>
              <p className="text-muted-foreground text-sm">
                Get our free app or use our website to get started
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 gradient-secondary rounded-full flex items-center justify-center mx-auto">
                <Calendar className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold">2. Book Consultation</h3>
              <p className="text-muted-foreground text-sm">
                Choose your preferred consultation type and available vet
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 gradient-care rounded-full flex items-center justify-center mx-auto">
                <Video className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold">3. Meet Your Vet</h3>
              <p className="text-muted-foreground text-sm">
                Connect with a licensed veterinarian through your chosen method
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 gradient-trust rounded-full flex items-center justify-center mx-auto">
                <Truck className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold">4. Get Treatment</h3>
              <p className="text-muted-foreground text-sm">
                Receive treatment plan and prescriptions delivered to your door
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button variant="hero" size="lg" asChild>
              <Link to="/book-consultation">
                Start Your First Consultation Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-hero">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground">
              Ready to give your pet the best care?
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Join thousands of pet owners who trust VolarPet's for their pet's health and wellbeing.
            </p>
            <div className="flex justify-center">
              <Button variant="secondary" size="lg" className="shadow-large" asChild>
                <Link to="/book-consultation">
                  <Video className="w-5 h-5 mr-2" />
                  Start Free Consultation
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ForPetOwners;
