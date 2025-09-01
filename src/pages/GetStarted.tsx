import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, Shield, Clock, Star, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const GetStarted = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    petName: "",
    petType: "",
    petAge: "",
    urgency: "",
    symptoms: "",
    consultationType: "",
    agreeTerms: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.consultationType === "video") {
      navigate("/video-consultation");
    } else if (formData.consultationType === "chat") {
      navigate("/chat-consultation");
    } else {
      navigate("/book-consultation");
    }
  };

  const features = [
    { icon: Clock, text: "24/7 availability" },
    { icon: Shield, text: "Licensed veterinarians" },
    { icon: Heart, text: "Compassionate care" },
    { icon: Star, text: "Trusted by 10,000+ pet owners" }
  ];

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

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Start Your Journey
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
              Get Professional Veterinary Care for Your Pet
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Connect with licensed veterinarians in minutes. Simple, convenient, and caring.
            </p>
            
            {/* Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center p-4 rounded-lg bg-card border">
                  <feature.icon className="w-8 h-8 text-primary mb-2" />
                  <span className="text-sm text-center">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Get Started Form */}
          <Card className="shadow-elegant">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Tell us about your pet</CardTitle>
              <CardDescription>
                Help us match you with the right veterinarian for your pet's needs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="petName">Pet's Name</Label>
                    <Input
                      id="petName"
                      placeholder="Enter your pet's name"
                      value={formData.petName}
                      onChange={(e) => setFormData(prev => ({ ...prev, petName: e.target.value }))}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="petType">Type of Pet</Label>
                    <Select value={formData.petType} onValueChange={(value) => setFormData(prev => ({ ...prev, petType: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select pet type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dog">Dog</SelectItem>
                        <SelectItem value="cat">Cat</SelectItem>
                        <SelectItem value="bird">Bird</SelectItem>
                        <SelectItem value="rabbit">Rabbit</SelectItem>
                        <SelectItem value="hamster">Hamster</SelectItem>
                        <SelectItem value="reptile">Reptile</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="petAge">Pet's Age</Label>
                    <Select value={formData.petAge} onValueChange={(value) => setFormData(prev => ({ ...prev, petAge: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select age range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="puppy">Puppy/Kitten (under 1 year)</SelectItem>
                        <SelectItem value="young">Young (1-3 years)</SelectItem>
                        <SelectItem value="adult">Adult (3-7 years)</SelectItem>
                        <SelectItem value="senior">Senior (7+ years)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="urgency">How urgent is this?</Label>
                    <Select value={formData.urgency} onValueChange={(value) => setFormData(prev => ({ ...prev, urgency: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select urgency level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="routine">Routine check-up</SelectItem>
                        <SelectItem value="mild">Mild concern</SelectItem>
                        <SelectItem value="moderate">Moderate concern</SelectItem>
                        <SelectItem value="urgent">Urgent but not emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="symptoms">What symptoms or concerns do you have?</Label>
                  <textarea
                    id="symptoms"
                    className="w-full min-h-[100px] p-3 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    placeholder="Describe your pet's symptoms, behavior changes, or any concerns you have..."
                    value={formData.symptoms}
                    onChange={(e) => setFormData(prev => ({ ...prev, symptoms: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Preferred consultation type</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className={`cursor-pointer transition-all ${formData.consultationType === 'video' ? 'ring-2 ring-primary bg-primary/5' : ''}`}
                          onClick={() => setFormData(prev => ({ ...prev, consultationType: 'video' }))}>
                      <CardContent className="p-4 text-center">
                        <CheckCircle className={`w-6 h-6 mx-auto mb-2 ${formData.consultationType === 'video' ? 'text-primary' : 'text-muted-foreground'}`} />
                        <h3 className="font-semibold mb-1">Video Call</h3>
                        <p className="text-sm text-muted-foreground">Face-to-face consultation</p>
                      </CardContent>
                    </Card>
                    
                    <Card className={`cursor-pointer transition-all ${formData.consultationType === 'chat' ? 'ring-2 ring-primary bg-primary/5' : ''}`}
                          onClick={() => setFormData(prev => ({ ...prev, consultationType: 'chat' }))}>
                      <CardContent className="p-4 text-center">
                        <CheckCircle className={`w-6 h-6 mx-auto mb-2 ${formData.consultationType === 'chat' ? 'text-primary' : 'text-muted-foreground'}`} />
                        <h3 className="font-semibold mb-1">Text Chat</h3>
                        <p className="text-sm text-muted-foreground">Message-based consultation</p>
                      </CardContent>
                    </Card>
                    
                    <Card className={`cursor-pointer transition-all ${formData.consultationType === 'phone' ? 'ring-2 ring-primary bg-primary/5' : ''}`}
                          onClick={() => setFormData(prev => ({ ...prev, consultationType: 'phone' }))}>
                      <CardContent className="p-4 text-center">
                        <CheckCircle className={`w-6 h-6 mx-auto mb-2 ${formData.consultationType === 'phone' ? 'text-primary' : 'text-muted-foreground'}`} />
                        <h3 className="font-semibold mb-1">Phone Call</h3>
                        <p className="text-sm text-muted-foreground">Voice-only consultation</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeTerms}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, agreeTerms: !!checked }))}
                  />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to the{" "}
                    <Link to="/terms" className="text-primary hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-primary hover:underline">
                      Privacy Policy
                    </Link>
                  </Label>
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full shadow-large"
                  disabled={!formData.agreeTerms || !formData.petName || !formData.petType || !formData.symptoms || !formData.consultationType}
                >
                  Continue to Consultation
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Trust Indicators */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">Trusted by pet owners worldwide</p>
            <div className="flex justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                <span>Licensed Vets</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;