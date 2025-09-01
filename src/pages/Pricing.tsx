import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { Link } from 'react-router-dom';
import { 
  Video,
  MessageCircle,
  Phone,
  Clock,
  Shield,
  Heart,
  Star,
  CheckCircle,
  X,
  ArrowRight,
  Zap,
  Crown,
  Users
} from 'lucide-react';

const Pricing = () => {
  const consultationTypes = [
    {
      icon: Video,
      title: 'Video Consultation',
      price: '$49',
      originalPrice: '$65',
      duration: '15-30 minutes',
      description: 'Comprehensive face-to-face consultation with HD video',
      features: [
        'Licensed veterinarian consultation',
        'HD video quality',
        'Screen sharing & recording',
        'Visual pet examination',
        'Treatment plan discussion',
        'Digital prescriptions',
        'Follow-up support included',
        'Health records access'
      ],
      popular: false,
      savings: 'Save $16'
    },
    {
      icon: MessageCircle,
      title: 'Chat Consultation',
      price: '$29',
      originalPrice: '$39',
      duration: 'Real-time chat',
      description: 'Quick text-based consultation with photo sharing',
      features: [
        'Instant messaging with vet',
        'Photo & video sharing',
        'Quick response time',
        'Perfect for follow-ups',
        'Basic health guidance',
        'Referral recommendations',
        'Digital health tips',
        'Symptom assessment'
      ],
      popular: true,
      savings: 'Save $10'
    },
    {
      icon: Phone,
      title: 'Phone Consultation',
      price: '$39',
      originalPrice: '$50',
      duration: '15-20 minutes',
      description: 'Traditional phone call consultation',
      features: [
        'Crystal clear audio quality',
        'Call recording available',
        'No video required',
        'Great for urgent matters',
        'Treatment recommendations',
        'Prescription services',
        'Behavioral advice',
        'Emergency guidance'
      ],
      popular: false,
      savings: 'Save $11'
    }
  ];

  const plans = [
    {
      name: 'Pay Per Visit',
      description: 'Perfect for occasional consultations',
      price: 'Starting at $29',
      period: 'per consultation',
      features: [
        'Access to all consultation types',
        'Licensed veterinarians',
        'Digital health records',
        'Basic customer support',
        'Mobile app access',
        'Prescription services'
      ],
      notIncluded: [
        'Priority booking',
        'Dedicated vet assignment',
        'Unlimited follow-ups'
      ],
      cta: 'Get Started',
      variant: 'outline'
    },
    {
      name: 'Pet Care Plus',
      description: 'Best value for regular pet care needs',
      price: '$19.99',
      period: 'per month',
      originalPrice: '$29.99',
      features: [
        'Everything in Pay Per Visit',
        '20% discount on all consultations',
        'Priority booking & scheduling',
        'Unlimited follow-up chats',
        'Preventive care reminders',
        'Advanced health tracking',
        'Dedicated customer support',
        'Family pet management'
      ],
      notIncluded: [
        'Dedicated vet assignment'
      ],
      cta: 'Start Free Trial',
      variant: 'hero',
      popular: true,
      savings: 'Save $10/month'
    },
    {
      name: 'Premium Care',
      description: 'Comprehensive care for multiple pets',  
      price: '$39.99',
      period: 'per month',
      originalPrice: '$59.99',
      features: [
        'Everything in Pet Care Plus',
        '30% discount on all consultations',
        'Dedicated veterinarian assignment',
        'Unlimited consultations',
        'Emergency consultation priority',
        'Specialist referrals included',
        'Advanced health analytics',
        'Concierge customer service'
      ],
      notIncluded: [],
      cta: 'Start Free Trial',
      variant: 'care',
      savings: 'Save $20/month'
    }
  ];

  const additionalServices = [
    {
      service: 'Prescription Delivery',
      price: 'Free',
      description: 'Standard shipping on all prescriptions'
    },
    {
      service: 'Express Prescription Delivery',
      price: '$9.99',
      description: 'Next-day delivery for urgent medications'
    },
    {
      service: 'Digital Health Certificate',
      price: '$15.00',
      description: 'Official health certificates for travel'
    },
    {
      service: 'Second Opinion Consultation',
      price: '$25.00',
      description: 'Additional vet review of diagnosis'
    }
  ];

  const faqs = [
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 7-day free trial for all subscription plans. You can cancel anytime during the trial period without any charges.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, Apple Pay, and Google Pay. All payments are processed securely through our encrypted payment system.'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Absolutely! You can cancel your subscription at any time from your account settings. There are no cancellation fees or penalties.'
    },
    {
      question: 'Are there any hidden fees?',
      answer: 'No hidden fees! Our pricing is completely transparent. The only additional costs might be optional services like express prescription delivery.'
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
              Transparent Pricing, No Surprises
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Affordable pet care for{' '}
              <span className="text-gradient-primary">every family</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Professional veterinary care shouldn't break the bank. Choose from flexible pricing options 
              that fit your budget and your pet's needs.
            </p>
            <div className="flex items-center justify-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">$29</div>
                <div className="text-sm text-muted-foreground">Starting Price</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4.9★</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Pricing */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              <span className="text-gradient-secondary">Pay-per-consultation</span> pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              No subscriptions required. Pay only when you need veterinary care for your pet.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {consultationTypes.map((type, index) => (
              <Card key={index} className={`group hover:shadow-large transition-smooth ${type.popular ? 'ring-2 ring-secondary shadow-large' : ''}`}>
                {type.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge variant="secondary" className="px-4 py-1">
                      <Crown className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center relative">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-smooth">
                    <type.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{type.title}</CardTitle>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-3">
                      <span className="text-sm text-muted-foreground line-through">{type.originalPrice}</span>
                      <Badge variant="outline" className="text-xs">{type.savings}</Badge>
                    </div>
                    <div className="text-4xl font-bold text-primary">{type.price}</div>
                    <CardDescription>{type.duration}</CardDescription>
                  </div>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {type.features.map((feature, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-accent-green flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    variant={type.popular ? "hero" : "outline"} 
                    className="w-full group-hover:shadow-medium transition-smooth"
                    asChild
                  >
                    <Link to={type.title === 'Video Consultation' ? '/video-consultation' : 
                              type.title === 'Chat Consultation' ? '/chat-consultation' : 
                              '/phone-consultation'}>
                      Choose {type.title.split(' ')[0]}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Save more with <span className="text-gradient-primary">subscription plans</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get better value and additional features with our flexible subscription options. 
              Cancel anytime with no penalties.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`group hover:shadow-large transition-smooth ${plan.popular ? 'ring-2 ring-secondary shadow-large scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge variant="secondary" className="px-4 py-1">
                      <Zap className="w-3 h-3 mr-1" />
                      Best Value
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                  
                  <div className="space-y-2">
                    {plan.originalPrice && (
                      <div className="flex items-center justify-center space-x-3">
                        <span className="text-sm text-muted-foreground line-through">{plan.originalPrice}</span>
                        <Badge variant="outline" className="text-xs">{plan.savings}</Badge>
                      </div>
                    )}
                    <div className="space-y-1">
                      <div className="text-4xl font-bold text-primary">{plan.price}</div>
                      <div className="text-sm text-muted-foreground">{plan.period}</div>
                    </div>
                    {plan.name !== 'Pay Per Visit' && (
                      <div className="text-xs text-muted-foreground">7-day free trial</div>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-accent-green flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                    {plan.notIncluded.map((feature, i) => (
                      <div key={i} className="flex items-center space-x-2 opacity-50">
                        <X className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    variant={plan.variant as any}
                    className="w-full group-hover:shadow-medium transition-smooth"
                    asChild
                  >
                    <Link to={plan.name === 'Pay Per Visit' ? '/book-consultation' : '/coming-soon'}>
                      {plan.cta}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 p-6 bg-accent/50 rounded-2xl">
            <h3 className="text-xl font-semibold mb-2">All plans include:</h3>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-accent-green" />
                <span>Licensed veterinarians</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-accent-green" />
                <span>24/7 availability</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-accent-green" />
                <span>Digital health records</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-accent-green" />
                <span>Multiple pets support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 px-4 bg-gradient-care">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-secondary-foreground">
              Additional services
            </h2>
            <p className="text-xl text-secondary-foreground/80 max-w-2xl mx-auto">
              Optional add-on services to enhance your pet care experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="text-center bg-card/90 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="text-lg">{service.service}</CardTitle>
                  <div className="text-2xl font-bold text-primary">{service.price}</div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Frequently asked <span className="text-gradient-primary">questions</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="group hover:shadow-medium transition-smooth">
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Button variant="outline" size="lg" asChild>
              <Link to="/contact">
                Contact Support
                <ArrowRight className="w-4 h-4 ml-2" />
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
              Ready to save on veterinary care?
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Join thousands of pet owners who are saving money while giving their pets the best care possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="shadow-large" asChild>
                <Link to="/coming-soon">
                  <Video className="w-5 h-5 mr-2" />
                  Start Free Trial
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary hover:bg-primary-foreground hover:text-primary" asChild>
                <Link to="/services-comparison">
                  Compare All Plans
                </Link>
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/70">
              7-day free trial • No setup fees • Cancel anytime
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
