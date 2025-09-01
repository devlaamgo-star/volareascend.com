import { Navigation } from '@/components/ui/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, Smartphone, Star, Shield, Clock, Users, CheckCircle, Play, Apple, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MobileApp = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Clock,
      title: "24/7 Access",
      description: "Connect with veterinarians anytime, anywhere with instant notifications"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "HIPAA-compliant platform with end-to-end encryption for all communications"
    },
    {
      icon: Users,
      title: "Multi-Pet Management",
      description: "Manage all your pets' health records and consultations in one app"
    },
    {
      icon: Star,
      title: "Offline Access",
      description: "Access your pet's medical records and previous consultations offline"
    }
  ];

  const appStats = [
    { number: "4.9", label: "App Store Rating", icon: Star },
    { number: "100k+", label: "Downloads", icon: Download },
    { number: "50k+", label: "Active Users", icon: Users },
    { number: "24/7", label: "Support", icon: Clock }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <Smartphone className="w-4 h-4 mr-2" />
            Mobile App
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Veterinary Care
            <span className="block text-primary">In Your Pocket</span>
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl mx-auto mb-8">
            Download our free mobile app and get instant access to licensed veterinarians. 
            Your pet's health is just a tap away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="animate-fade-in hover-scale">
              <Apple className="w-5 h-5 mr-2" />
              Download for iOS
            </Button>
            <Button variant="outline" size="lg" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-primary">
              <Download className="w-5 h-5 mr-2" />
              Download for Android
            </Button>
          </div>
        </div>
      </section>

      {/* App Stats */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {appStats.map((stat, index) => (
              <div key={index} className="animate-fade-in">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Our Mobile App?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the convenience of veterinary care with features designed for pet owners on the go
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-large transition-smooth hover-scale p-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mr-4">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* App Showcase */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">See It In Action</h2>
            <p className="text-xl text-muted-foreground">
              Watch how easy it is to connect with veterinarians using our mobile app
            </p>
          </div>

          <Card className="overflow-hidden shadow-large">
            <div className="bg-gradient-primary p-12 text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Play className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">App Demo Video</h3>
              <p className="text-primary-foreground/90 mb-6">
                See how our app works in under 2 minutes
              </p>
              <Button variant="secondary" size="lg">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* How to Get Started */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Get Started in 3 Easy Steps</h2>
            <p className="text-xl text-muted-foreground">
              From download to your first consultation in minutes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Download & Install</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Download the app from App Store or Google Play and create your account
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                  <span>Free download</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                  <span>Quick registration</span>
                </div>
              </div>
            </Card>

            <Card className="text-center p-6">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Add Your Pets</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Create profiles for your pets with photos and basic health information
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                  <span>Multiple pet profiles</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                  <span>Photo uploads</span>
                </div>
              </div>
            </Card>

            <Card className="text-center p-6">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Start Consulting</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Choose your consultation type and connect with a licensed veterinarian
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                  <span>Instant connection</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                  <span>24/7 availability</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-16 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-secondary-foreground mb-4">
            Ready to Download?
          </h2>
          <p className="text-xl text-secondary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of pet owners who trust our mobile app for their veterinary care needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button variant="hero" size="lg" className="hover-scale">
              <Apple className="w-5 h-5 mr-2" />
              Download for iOS
            </Button>
            <Button variant="outline" size="lg" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-primary">
              <Download className="w-5 h-5 mr-2" />
              Download for Android
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-primary" onClick={() => navigate('/book-consultation')}>
              <Star className="w-5 h-5 mr-2" />
              Book Consultation
            </Button>
            <Button variant="outline" size="lg" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-primary" onClick={() => navigate('/how-it-works')}>
              Learn How It Works
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MobileApp;