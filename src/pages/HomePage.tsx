import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { Helmet } from 'react-helmet';
import { 
  Video, 
  Clock, 
  Heart, 
  Shield, 
  Star, 
  Users, 
  Stethoscope,
  MessageCircle,
  Calendar,
  Award,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import heroVet from '@/assets/hero-vet.jpg';
import petOwnerConsultation from '@/assets/pet-owner-consultation.jpg';
import happyPets from '@/assets/happy-pets.jpg';

const HomePage = () => {
  const features = [
    {
      icon: Video,
      title: '24/7 Video Consultations',
      description: 'Connect with licensed veterinarians anytime, anywhere through secure video calls.',
    },
    {
      icon: Clock,
      title: 'Instant Access',
      description: 'Get professional veterinary advice within minutes, not days.',
    },
    {
      icon: Shield,
      title: 'Licensed Professionals',
      description: 'All our veterinarians are licensed and experienced professionals.',
    },
    {
      icon: Heart,
      title: 'Personalized Care',
      description: 'Receive tailored treatment plans for your beloved pets.',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Pet Owners' },
    { number: '2K+', label: 'Licensed Veterinarians' },
    { number: '500K+', label: 'Consultations Completed' },
    { number: '4.9★', label: 'Average Rating' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'New York, NY',
      rating: 5,
      comment: "VolarPet's saved my cat's life! The vet was so professional and caring.",
      petType: 'Cat Owner',
    },
    {
      name: 'Mike Rodriguez',
      location: 'Los Angeles, CA',
      rating: 5,
      comment: 'Amazing service! Got help for my dog at 2 AM when no clinics were open.',
      petType: 'Dog Owner',
    },
    {
      name: 'Emily Chen',
      location: 'Chicago, IL',
      rating: 5,
      comment: 'The prescription delivery feature is incredibly convenient. Highly recommend!',
      petType: 'Rabbit Owner',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>VolarPet's - 24/7 Online Veterinary Consultations | Licensed Vets Available Now</title>
        <meta name="description" content="Connect with licensed veterinarians 24/7 through secure video consultations. Get expert pet care, prescriptions, and peace of mind from home. 50K+ happy pet owners trust VolarPet's." />
        <meta name="keywords" content="online vet, video consultation, pet care, veterinary telemedicine, 24/7 vet, pet health, emergency pet care, licensed veterinarian, pet consultation" />
        <meta property="og:title" content="VolarPet's - 24/7 Online Veterinary Care for Your Beloved Pets" />
        <meta property="og:description" content="Stop worrying about your pet's health. Connect with 2K+ licensed veterinarians instantly. Video consultations, chat support, and prescription delivery available 24/7." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://volarpets.com" />
        <meta property="og:image" content="https://volarpets.com/og-image-home.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="VolarPet's - 24/7 Online Veterinary Consultations" />
        <meta name="twitter:description" content="Connect with licensed vets instantly. Video calls, chat support, prescriptions delivered. 4.9★ rating from 50K+ pet owners." />
        <link rel="canonical" href="https://volarpets.com" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "VolarPet's",
              "url": "https://volarpets.com",
              "logo": "https://volarpets.com/logo.png",
              "description": "24/7 online veterinary consultations with licensed professionals",
              "founder": {
                "@type": "Person",
                "name": "VolarPet's Team"
              },
              "foundingDate": "2024",
              "areaServed": {
                "@type": "Country",
                "name": "United States"
              },
              "serviceType": "Veterinary Telemedicine",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "50000"
              },
              "offers": {
                "@type": "Offer",
                "description": "Online veterinary consultation services",
                "priceRange": "$29-$49"
              }
            }
          `}
        </script>
      </Helmet>
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Star className="w-4 h-4 mr-2" />
                  #1 Veterinary Telehealth Platform
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Stop worrying about your{' '}
                  <span className="text-gradient-primary">pet's health</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Connect with licensed veterinarians 24/7 through video consultations. 
                  Get expert care, prescriptions, and peace of mind - all from home.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="lg" className="shadow-large" asChild>
                  <Link to="/book-consultation">
                    <Video className="w-5 h-5 mr-2" />
                    Start Free Consultation
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/chat-consultation">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat with a Vet
                  </Link>
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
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
                src={heroVet}
                alt="Professional veterinarian ready to help"
                className="rounded-2xl shadow-large animate-float"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-medium border animate-pulse-soft">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-accent-green rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">2,847 vets online now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why pet owners choose <span className="text-gradient-primary">VolarPet's</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're revolutionizing pet healthcare with technology that puts your pet's wellbeing first.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 bg-card/50 backdrop-blur-sm hover:shadow-medium transition-smooth">
                <CardHeader>
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Get veterinary care in <span className="text-gradient-secondary">3 simple steps</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 gradient-secondary rounded-full flex items-center justify-center mx-auto">
                <Calendar className="w-10 h-10 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">1. Book Instantly</h3>
              <p className="text-muted-foreground">
                Choose from thousands of available veterinarians and book your consultation in seconds.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 gradient-care rounded-full flex items-center justify-center mx-auto">
                <Video className="w-10 h-10 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">2. Video Consultation</h3>
              <p className="text-muted-foreground">
                Have a secure video call with a licensed veterinarian to discuss your pet's health.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 gradient-trust rounded-full flex items-center justify-center mx-auto">
                <Stethoscope className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">3. Get Treatment</h3>
              <p className="text-muted-foreground">
                Receive a diagnosis, treatment plan, and prescriptions delivered to your door.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button variant="hero" size="lg" asChild>
              <Link to="/book-consultation">
                Start Your First Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gradient-care">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-secondary-foreground">
              What pet owners are <span className="text-gradient-primary">saying</span>
            </h2>
            <p className="text-xl text-secondary-foreground/80 max-w-2xl mx-auto">
              Real stories from real pet parents who trust VolarPet's
            </p>
          </div>

          <div className="relative overflow-hidden">
            <div className="animate-[slide-right_20s_linear_infinite] flex space-x-6 w-max">
              {/* Review 1 - Sarah with her cat */}
              <div className="flex items-start space-x-4 bg-card p-6 rounded-2xl shadow-medium w-80 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1551717743-49959800b1f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80" 
                  alt="Sarah M." 
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold">Sarah M.</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    "VolarPet's saved my cat Whiskers when she was having breathing issues at midnight. Dr. Johnson was incredibly professional and guided me through everything until we could get to the emergency clinic."
                  </p>
                </div>
              </div>

              {/* Review 2 - Mike with his dog */}
              <div className="flex items-start space-x-4 bg-card p-6 rounded-2xl shadow-medium w-80 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80" 
                  alt="Mike R." 
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold">Mike R.</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    "My German Shepherd Max was limping badly on Sunday evening. The video consultation helped me understand it wasn't urgent, but got me a treatment plan and pain relief advice immediately."
                  </p>
                </div>
              </div>

              {/* Review 3 - Jessica with her rabbit */}
              <div className="flex items-start space-x-4 bg-card p-6 rounded-2xl shadow-medium w-80 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80" 
                  alt="Jessica L." 
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold">Jessica L.</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    "As a first-time rabbit owner, I had so many questions about Bella's diet and behavior. The chat consultation was perfect - quick responses and detailed dietary recommendations."
                  </p>
                </div>
              </div>

              {/* Review 4 - David with prescription delivery */}
              <div className="flex items-start space-x-4 bg-card p-6 rounded-2xl shadow-medium w-80 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80" 
                  alt="David K." 
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold">David K.</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    "My senior dog Luna needed ongoing medication for arthritis. The prescription delivery service is incredibly convenient - medication arrives next day with clear instructions and follow-up care."
                  </p>
                </div>
              </div>

              {/* Review 5 - Lisa with multiple cats */}
              <div className="flex items-start space-x-4 bg-card p-6 rounded-2xl shadow-medium w-80 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80" 
                  alt="Lisa T." 
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold">Lisa T.</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    "With three cats (Milo, Coco, and Tiger), I needed different specialists. VolarPet's matched me with feline behavior, nutrition, and senior care experts. Each consultation was perfectly tailored!"
                  </p>
                </div>
              </div>


              {/* Duplicate reviews for seamless loop */}
              <div className="flex items-start space-x-4 bg-card p-6 rounded-2xl shadow-medium w-80 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1551717743-49959800b1f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80" 
                  alt="Sarah M." 
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold">Sarah M.</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    "VolarPet's saved my cat Whiskers when she was having breathing issues at midnight. Dr. Johnson was incredibly professional and guided me through everything until we could get to the emergency clinic."
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-card p-6 rounded-2xl shadow-medium w-80 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80" 
                  alt="Mike R." 
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold">Mike R.</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    "My German Shepherd Max was limping badly on Sunday evening. The video consultation helped me understand it wasn't urgent, but got me a treatment plan and pain relief advice immediately."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-hero rounded-3xl p-8 lg:p-12 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground">
                Your pet's health shouldn't wait
              </h2>
              <p className="text-xl text-primary-foreground/90">
                Get professional veterinary care right now. No waiting rooms, no stress - just expert care when you need it most.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg" className="shadow-large" asChild>
                  <Link to="/book-consultation">
                    <Video className="w-5 h-5 mr-2" />
                    Start Free Consultation
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="border-primary-foreground hover:bg-primary-foreground hover:text-primary" style={{color: '#0e9aa4'}} asChild>
                  <Link to="/how-it-works">
                    Learn More
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Latest from our <span className="text-gradient-primary">blog</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Expert advice, tips, and insights to help you keep your pets healthy and happy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-large transition-smooth overflow-hidden cursor-pointer">
              <Link to="/article/essential-care-tips-for-your-aging-pets-golden-years">
                <div className="aspect-video relative">
                  <img 
                    src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                    alt="Senior pet care" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2">Senior Pet Care</Badge>
                  <CardTitle className="group-hover:text-primary transition-smooth">
                    Essential Care Tips for Your Aging Pet's Golden Years
                  </CardTitle>
                  <CardDescription>
                    Discover how to keep your senior pet comfortable, healthy, and happy with specialized care routines, diet adjustments, and early detection strategies for age-related conditions.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Dr. Maria Santos</span>
                    <span>7 min read</span>
                  </div>
                </CardContent>
              </Link>
            </Card>

            <Card className="group hover:shadow-large transition-smooth overflow-hidden cursor-pointer">
              <Link to="/article/building-the-ultimate-pet-emergency-kit-a-vets-checklist">
                <div className="aspect-video relative">
                  <img 
                    src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                    alt="Pet emergency kit" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2">Emergency Preparedness</Badge>
                  <CardTitle className="group-hover:text-primary transition-smooth">
                    Building the Ultimate Pet Emergency Kit: A Vet's Checklist
                  </CardTitle>
                  <CardDescription>
                    Be prepared for any pet emergency with our comprehensive guide to essential supplies, medications, and important documents every pet owner should have ready.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Dr. James Wilson</span>
                    <span>6 min read</span>
                  </div>
                </CardContent>
              </Link>
            </Card>

            <Card className="group hover:shadow-large transition-smooth overflow-hidden cursor-pointer">
              <Link to="/article/how-pets-boost-mental-health-the-science-behind-the-bond">
                <div className="aspect-video relative">
                  <img 
                    src="https://images.unsplash.com/photo-1548681528-6a5c45b66b42?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                    alt="Mental health and pets" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2">Mental Wellness</Badge>
                  <CardTitle className="group-hover:text-primary transition-smooth">
                    How Pets Boost Mental Health: The Science Behind the Bond
                  </CardTitle>
                  <CardDescription>
                    Explore the fascinating research on how pet ownership reduces stress, anxiety, and depression while improving overall mental wellness and social connections.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Dr. Lisa Chen</span>
                    <span>9 min read</span>
                  </div>
                </CardContent>
              </Link>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link to="/articles">
                View All Articles
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
