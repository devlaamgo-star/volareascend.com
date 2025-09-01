import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navigation } from '@/components/ui/navigation';
import { Badge } from '@/components/ui/badge';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { 
  CheckCircle,
  Calendar,
  Clock,
  Video,
  Mail,
  Phone,
  Download,
  Star,
  Heart,
  MessageCircle,
  FileText,
  Share2,
  User,
  CreditCard,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

const ConsultationConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState<any>(null);
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    // Get booking data from location state or localStorage
    const data = location.state || JSON.parse(localStorage.getItem('lastBooking') || '{}');
    setBookingData(data);

    if (!data.bookingId) {
      navigate('/book-consultation');
      return;
    }

    // Set up response time countdown
    const responseTime = new Date();
    responseTime.setHours(responseTime.getHours() + Math.floor(Math.random() * 12) + 12); // 12-24 hours
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = responseTime.getTime() - now;
      
      if (distance > 0) {
        const hours = Math.floor(distance / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        setCountdown(`${hours}h ${minutes}m`);
      } else {
        setCountdown('Soon');
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [location.state, navigate]);

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Loading confirmation...</h1>
        </div>
      </div>
    );
  }

  const nextSteps = [
    {
      icon: Mail,
      title: 'Check Your Email',
      description: 'We\'ve sent confirmation details and a calendar invite to your email address.'
    },
    {
      icon: Video,
      title: 'Join the Video Call',
      description: 'Use the link in your email or click the "Join Consultation" button below at your appointment time.'
    },
    {
      icon: FileText,
      title: 'Prepare Information',
      description: 'Have your pet\'s medical history ready and ensure good lighting for the video call.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Confirmation Hero */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
            Consultation Booked Successfully!
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-2xl mx-auto">
            Your appointment with a licensed veterinarian has been confirmed. We'll take great care of {bookingData.petName}.
          </p>
        </div>
      </section>

      {/* Appointment Details */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Main Details Card */}
            <Card className="shadow-large">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Appointment Details</CardTitle>
                  <Badge variant="secondary" className="bg-accent-green/20 text-accent-green">
                    Confirmed
                  </Badge>
                </div>
                <CardDescription>Confirmation #{bookingData.bookingId}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Heart className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium">Pet Name</div>
                    <div className="text-muted-foreground">{bookingData.petName}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Video className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium">Consultation Type</div>
                    <div className="text-muted-foreground">{location.state?.type || 'Video Consultation'}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium">Date</div>
                    <div className="text-muted-foreground">{bookingData.preferredDate}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium">Time</div>
                    <div className="text-muted-foreground">{bookingData.preferredTime}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium">Veterinarian</div>
                    <div className="text-muted-foreground">{bookingData.selectedVet?.name || 'Dr. Sarah Johnson'}</div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Total Paid</span>
                    <span className="text-xl font-bold text-primary">${bookingData.totalAmount?.toFixed(2) || '49.00'}</span>
                  </div>
                </div>

                {/* Processing Status */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-blue-800">Order Processing</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Your order is being processed by our team. We will respond within 12-24 hours with your consultation details and meeting links.
                  </p>
                  <div className="mt-2 text-sm font-medium text-blue-800">
                    Expected response in: {countdown}
                  </div>
                </div>

                {/* Meeting Links */}
                {bookingData.zoomLink && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-800 mb-2">Meeting Links Generated</h4>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                        <a href={bookingData.zoomLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Join Zoom Meeting
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                        <a href={bookingData.meetLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Join Google Meet
                        </a>
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Quick Actions</CardTitle>
                <CardDescription>Manage your upcoming consultation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="hero" size="lg" className="w-full">
                  <Video className="w-5 h-5 mr-2" />
                  Join Consultation (15 min early)
                </Button>
                
                <Button variant="outline" className="w-full">
                  <Download className="w-5 h-5 mr-2" />
                  Download Appointment Details
                </Button>

                <Button variant="outline" className="w-full">
                  <Calendar className="w-5 h-5 mr-2" />
                  Add to Calendar
                </Button>

                <Button variant="outline" className="w-full">
                  <Share2 className="w-5 h-5 mr-2" />
                  Share Appointment
                </Button>

                <div className="pt-4 border-t">
                  <div className="text-sm text-muted-foreground text-center mb-3">
                    Need to make changes?
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Reschedule
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* What to Expect */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-xl">What to Expect</CardTitle>
              <CardDescription>Here's what happens next</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                {nextSteps.map((step, index) => (
                  <div key={index} className="text-center space-y-3">
                    <div className="w-12 h-12 gradient-secondary rounded-xl flex items-center justify-center mx-auto">
                      <step.icon className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card className="mt-8 bg-accent/30">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h3 className="text-lg font-semibold">Need Help?</h3>
                <p className="text-muted-foreground">
                  Our support team is available 24/7 to assist you with any questions about your consultation.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="outline">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Support
                  </Button>
                  <Button variant="outline">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Live Chat
                  </Button>
                  <Button variant="outline">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Us
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ConsultationConfirmation;
