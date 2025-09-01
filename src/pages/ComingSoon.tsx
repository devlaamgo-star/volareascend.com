import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Smartphone, Bell, Download, Calendar, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";

const ComingSoon = () => {
  const [email, setEmail] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const handleNotifyMe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    // Simulate email submission
    toast({
      title: "Thank you for your trust! 🎉",
      description: "We will notify you as soon as our mobile app is ready for download.",
    });
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/how-it-works" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to How It Works
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Coming Soon Badge */}
          <Badge variant="secondary" className="mb-6 text-lg px-4 py-2">
            Coming Soon
          </Badge>

          {/* Main Content */}
          <div className="mb-12">
            <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl flex items-center justify-center">
              <Smartphone className="w-16 h-16 text-primary" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
              Mobile App Coming Soon
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
              We&apos;re working hard to bring you the best mobile experience for veterinary care. Stay tuned!
            </p>
          </div>

          {/* Features Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Download className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Easy Access</h3>
                <p className="text-sm text-muted-foreground">
                  Quick access to consultations from your phone
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Bell className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Push Notifications</h3>
                <p className="text-sm text-muted-foreground">
                  Get notified about appointments and messages
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Scheduling</h3>
                <p className="text-sm text-muted-foreground">
                  Book and manage appointments on the go
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Notify Me Section */}
          <Card className="p-8 shadow-elegant">
            <CardContent className="p-0">
              <h2 className="text-2xl font-bold mb-4">Get Notified When We Launch</h2>
              <p className="text-muted-foreground mb-6">
                Be the first to know when our mobile app is available for download.
              </p>
              
              <form onSubmit={handleNotifyMe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                />
                <Button type="submit" variant="hero" size="lg" className="shadow-large">
                  Notify Me
                </Button>
              </form>
              
              <p className="text-xs text-muted-foreground mt-4">
                We&apos;ll only send you updates about the app launch. No spam, ever.
              </p>
            </CardContent>
          </Card>

          {/* Timeline */}
          <div className="mt-16">
            <h3 className="text-xl font-semibold mb-8">Development Timeline</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-lg bg-card border">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  ✓
                </div>
                <div className="text-left">
                  <h4 className="font-semibold">Design & Planning</h4>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 rounded-lg bg-card border">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <div className="text-left">
                  <h4 className="font-semibold">Development</h4>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 border">
                <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-muted-foreground">Testing & Launch</h4>
                  <p className="text-sm text-muted-foreground">Coming Soon</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16">
            <p className="text-muted-foreground mb-6">
              In the meantime, you can still access all our services through the web app
            </p>
            <Link to="/get-started">
              <Button variant="secondary" size="lg" className="shadow-large">
                <Star className="w-5 h-5 mr-2" />
                Start Web Consultation
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
