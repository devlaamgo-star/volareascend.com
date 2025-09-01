import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Navigation } from '@/components/ui/navigation';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from '@/components/ui/use-toast';
import { 
  Phone,
  Mail,
  MessageCircle,
  Clock,
  MapPin,
  Send,
  Headphones,
  Heart,
  Star
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showChatPopup, setShowChatPopup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Message received! 📧",
      description: "Your message has been received. We will contact you within 24-48 hours.",
    });
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const handleContactNow = (method: string) => {
    if (method === 'Live Chat') {
      toast({
        title: "Live Chat Coming Soon 💬",
        description: "Our live chat feature is currently in development. Please call or email us for immediate assistance.",
      });
    } else if (method === 'Emergency Support') {
      // Open phone dialer
      window.open('tel:+447457423054');
    } else if (method === 'Email Support') {
      // Open email client
      window.open('mailto:contact@volareascend.com?subject=Support Request&body=Hello VolarPet\'s team,');
    }
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Emergency Support',
      description: '24/7 emergency veterinary support line',
      contact: '+44 7457 423054',
      availability: 'Available 24/7'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our customer support team',
      contact: 'Start Live Chat',
      availability: 'Mon-Sun 6AM-12AM EST'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email for non-urgent matters',
      contact: 'contact@volareascend.com',
      availability: 'Response within 24 hours'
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
              <Headphones className="w-4 h-4 mr-2" />
              Get in Touch
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              We're here to{' '}
              <span className="text-gradient-primary">help you and your pet</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Have questions about our services? Need technical support? Want to join our veterinary network? 
              We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center group hover:shadow-large transition-smooth">
                <CardHeader>
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-smooth">
                    <method.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{method.title}</CardTitle>
                  <CardDescription className="text-base">{method.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-lg font-semibold text-primary">{method.contact}</div>
                  <div className="text-sm text-muted-foreground">{method.availability}</div>
                  <Button 
                    variant="hero" 
                    className="w-full"
                    onClick={() => handleContactNow(method.title)}
                  >
                    Contact Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Send us a <span className="text-gradient-secondary">message</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
            </div>

            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">First Name</label>
                    <Input 
                      placeholder="Your first name"
                      value={formData.firstName}
                      onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Last Name</label>
                    <Input 
                      placeholder="Your last name"
                      value={formData.lastName}
                      onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Email Address</label>
                  <Input 
                    type="email" 
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Subject</label>
                  <Input 
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Message</label>
                  <Textarea 
                    placeholder="Tell us how we can help you..."
                    className="min-h-[120px]"
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-care">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-foreground">
              Ready to get started?
            </h2>
            <p className="text-xl text-secondary-foreground/90">
              Don't wait - your pet's health is important. Connect with a licensed veterinarian today.
            </p>
            <Button variant="outline" size="lg" className="border-secondary-foreground hover:bg-secondary-foreground hover:text-secondary" style={{color: '#ff8a5e'}} asChild>
              <Link to="/book-consultation">
                <Heart className="w-5 h-5 mr-2" />
                Start Consultation Now
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
