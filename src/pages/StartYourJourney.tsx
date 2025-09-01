import { Navigation } from '@/components/ui/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Shield, Clock, Users, CheckCircle, ArrowRight, Star, Video, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StartYourJourney() {
  const steps = [
    {
      number: "01",
      title: "Choose Your Service",
      description: "Select from video, chat, or phone consultations based on your preference and your pet's needs.",
      icon: Video
    },
    {
      number: "02", 
      title: "Book Appointment",
      description: "Schedule a convenient time that works for you. Same-day appointments often available.",
      icon: Clock
    },
    {
      number: "03",
      title: "Meet Your Vet",
      description: "Connect with a licensed veterinarian who will provide expert care and guidance.",
      icon: Users
    },
    {
      number: "04",
      title: "Get Care Plan",
      description: "Receive personalized recommendations and follow-up care instructions for your pet.",
      icon: Heart
    }
  ];

  const benefits = [
    "24/7 availability - no waiting for clinic hours",
    "Licensed, experienced veterinarians",
    "Secure, HIPAA-compliant platform",
    "Affordable consultations starting at £29",
    "Follow-up care and medical records",
    "Prescription services when needed"
  ];

  const consultationTypes = [
    {
      type: "Video Consultation",
      price: "£39",
      duration: "15-30 minutes",
      description: "Face-to-face consultation for visual examination and detailed assessment",
      icon: Video,
      features: ["Visual examination", "Real-time interaction", "Screen sharing", "Recording available"],
      link: "/video-consultation"
    },
    {
      type: "Chat Consultation", 
      price: "£29",
      duration: "Text-based",
      description: "Written consultation with photo sharing for non-urgent concerns",
      icon: MessageCircle,
      features: ["Photo sharing", "Written records", "Quick responses", "Lower cost"],
      link: "/chat-consultation"
    },
    {
      type: "Phone Consultation",
      price: "£34",
      duration: "15-20 minutes", 
      description: "Voice consultation for immediate guidance and advice",
      icon: Phone,
      features: ["Immediate connection", "Voice guidance", "Quick assessment", "No video needed"],
      link: "/phone-consultation"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center">
              <Heart className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Start Your Pet Care Journey
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Connect with licensed veterinarians in minutes. Professional care for your pet, 
            whenever and wherever you need it most.
          </p>
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="flex space-x-1">
              {[1,2,3,4,5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">4.9/5 from 2,000+ pet owners</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Getting professional veterinary care for your pet is simple and straightforward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-elegant transition-smooth">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <Badge variant="secondary" className="mb-4">{step.number}</Badge>
                <h3 className="text-lg font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Choose Your Consultation Type
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select the consultation format that best suits your pet's needs and your preferences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {consultationTypes.map((consultation, index) => (
              <Card key={index} className="p-8 hover:shadow-elegant transition-smooth">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <consultation.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{consultation.type}</h3>
                  <div className="text-3xl font-bold text-primary mb-1">{consultation.price}</div>
                  <p className="text-sm text-muted-foreground mb-4">{consultation.duration}</p>
                  <p className="text-muted-foreground mb-6">{consultation.description}</p>
                </div>

                <div className="space-y-3 mb-8">
                  {consultation.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to={consultation.link} className="w-full">
                  <Button className="w-full">
                    Book {consultation.type}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose VolarPet's?
            </h2>
            <p className="text-muted-foreground">
              Professional veterinary care designed around your busy life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="p-12 gradient-primary text-primary-foreground">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of pet owners who trust VolarPet's for their pet's health and well-being.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Link to="/book-consultation">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  <Heart className="w-5 h-5 mr-2" />
                  Book Your First Consultation
                </Button>
              </Link>
              <Link to="/contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-black hover:bg-white/10"
                >
                  Have Questions? Contact Us
                </Button>
              </Link>
            </div>
            <p className="text-sm mt-6 opacity-75">
              No subscription required • Pay per consultation • Secure & confidential
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
