import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Navigation } from '@/components/ui/navigation';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { 
  Video, 
  MessageCircle, 
  Phone, 
  CheckCircle, 
  Clock, 
  CreditCard,
  ArrowLeft
} from 'lucide-react';

const ServicesComparison = () => {
  const services = [
    {
      name: 'Video Consultation',
      price: '$49',
      duration: '15-30 minutes',
      icon: Video,
      features: [
        'Face-to-face interaction',
        'Visual examination',
        'Screen recording',
        'Multi-device support',
        'HD video quality',
        'Prescription services',
        'Follow-up support',
        'Digital health records'
      ],
      bestFor: 'Comprehensive consultations, behavioral issues, wound assessment',
      availability: '24/7'
    },
    {
      name: 'Chat Consultation',
      price: '$29',
      duration: 'Real-time',
      icon: MessageCircle,
      features: [
        'Instant messaging',
        'Photo sharing',
        'Quick responses',
        'Chat history',
        'Basic guidance',
        'Referral services',
        'Follow-up messages',
        'Document sharing'
      ],
      bestFor: 'Quick questions, medication queries, general advice',
      availability: '24/7'
    },
    {
      name: 'Phone Consultation',
      price: '$39',
      duration: '15-20 minutes',
      icon: Phone,
      features: [
        'Voice consultation',
        'Crystal clear audio',
        'Call recording',
        'Medical advice',
        'Treatment plans',
        'Prescription services',
        'Flexible scheduling',
        'Emergency support'
      ],
      bestFor: 'Urgent concerns, follow-ups, when video isn\'t available',
      availability: '24/7'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <Link to="/for-pet-owners">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Pet Owners
              </Button>
            </Link>
            
            <div className="text-center space-y-4 mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold">
                Compare Our <span className="text-gradient-primary">Veterinary Services</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose the consultation method that best fits your pet's needs and your schedule.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="relative hover:shadow-large transition-smooth group">
                {index === 0 && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}
                
                <CardHeader className="text-center">
                  <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-smooth">
                    <service.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-2xl">{service.name}</CardTitle>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-primary">{service.price}</div>
                    <div className="text-muted-foreground">{service.duration}</div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2 text-accent-blue">Best for:</h4>
                    <p className="text-sm text-muted-foreground">{service.bestFor}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      Availability:
                    </h4>
                    <p className="text-sm text-accent-green">{service.availability}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Features included:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-accent-green flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link to="/book-consultation">
                    <Button variant="hero" className="w-full group-hover:shadow-glow transition-smooth">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Choose {service.name.split(' ')[0]}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <div className="bg-accent/30 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Not sure which service is right for you?</h3>
              <p className="text-muted-foreground mb-6">
                Our veterinary team can help you choose the best consultation method based on your pet's specific needs.
              </p>
              <Link to="/contact">
                <Button variant="care" size="lg">
                  Get Personalized Recommendation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesComparison;