import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import ReCAPTCHA from 'react-google-recaptcha';
import { Navigation } from '@/components/ui/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/use-toast';
import { 
  Clock, 
  Shield, 
  CreditCard, 
  Tag, 
  User, 
  Heart, 
  Calendar,
  AlertCircle,
  CheckCircle,
  ArrowLeft,
  Zap
} from 'lucide-react';

// Stripe test key
const stripePromise = loadStripe('pk_test_51234567890abcdef');

// Form validation schema
const checkoutSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  petName: z.string().min(1, 'Pet name is required'),
  petType: z.string().min(1, 'Please select pet type'),
  petBreed: z.string().optional(),
  petAge: z.string().min(1, 'Pet age is required'),
  symptoms: z.string().min(10, 'Please describe symptoms (minimum 10 characters)'),
  preferredDate: z.string().min(1, 'Preferred date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  urgency: z.string().min(1, 'Please select urgency level'),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

// Mock veterinarians data
const veterinarians = [
  {
    id: 'vet1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Emergency & Internal Medicine',
    experience: '15+ years',
    rating: 4.9,
    availability: 'Available now',
    price: 49,
  },
  {
    id: 'vet2', 
    name: 'Dr. Michael Rodriguez',
    specialization: 'General Practice & Surgery',
    experience: '12+ years',
    rating: 4.8,
    availability: 'Available in 15 min',
    price: 49,
  },
  {
    id: 'vet3',
    name: 'Dr. Emily Chen',
    specialization: 'Behavior & Nutrition',
    experience: '10+ years', 
    rating: 4.9,
    availability: 'Available in 30 min',
    price: 49,
  }
];

// Mock coupons
const validCoupons = {
  'FIRST20': { discount: 20, type: 'percentage', description: '20% off first consultation' },
  'SAVE10': { discount: 10, type: 'fixed', description: '$10 off any consultation' },
  'NEWPET': { discount: 15, type: 'percentage', description: '15% off for new pet owners' }
};

const CheckoutTimer = ({ onExpire }: { onExpire: () => void }) => {
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onExpire]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex items-center gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg mb-4">
      <Clock className="w-5 h-5 text-orange-600" />
      <span className="text-sm font-medium text-orange-800">
        Session expires in: {minutes}:{seconds.toString().padStart(2, '0')}
      </span>
    </div>
  );
};

const PaymentForm = ({ onSuccess, amount, formData }: { 
  onSuccess: (paymentData: any) => void; 
  amount: number;
  formData: CheckoutFormData;
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');

  const handleStripePayment = async () => {
    if (!stripe || !elements) return;

    setIsLoading(true);
    const cardElement = elements.getElement(CardElement);

    try {
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement!,
        billing_details: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
        },
      });

      if (error) {
        toast({
          title: "Payment failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        onSuccess({
          id: 'pi_test_' + Math.random().toString(36).substr(2, 9),
          method: 'stripe',
          amount: amount,
          status: 'succeeded'
        });
      }
    } catch (error) {
      toast({
        title: "Payment error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button 
          variant={paymentMethod === 'stripe' ? 'default' : 'outline'}
          onClick={() => setPaymentMethod('stripe')}
          className="flex-1"
        >
          <CreditCard className="w-4 h-4 mr-2" />
          Credit Card
        </Button>
        <Button 
          variant={paymentMethod === 'paypal' ? 'default' : 'outline'}
          onClick={() => setPaymentMethod('paypal')}
          className="flex-1"
        >
          PayPal
        </Button>
      </div>

      {paymentMethod === 'stripe' && (
        <div className="space-y-4">
          <div className="p-4 border rounded-lg">
            <CardElement 
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                      color: '#aab7c4',
                    },
                  },
                },
              }}
            />
          </div>
          <Button 
            onClick={handleStripePayment}
            disabled={!stripe || isLoading}
            className="w-full"
          >
            {isLoading ? 'Processing...' : `Pay $${amount.toFixed(2)} with Stripe`}
          </Button>
        </div>
      )}

      {paymentMethod === 'paypal' && (
        <PayPalButtons
          style={{ layout: 'vertical' }}
          createOrder={(data, actions) => {
            return actions.order.create({
              intent: 'CAPTURE',
              purchase_units: [{
                amount: {
                  currency_code: 'USD',
                  value: amount.toString(),
                },
                description: `VolarPet's Consultation`,
              }],
            });
          }}
          onApprove={(data, actions) => {
            return actions.order!.capture().then((details) => {
              onSuccess({
                id: details.id,
                method: 'paypal',
                amount: amount,
                status: 'completed'
              });
            });
          }}
          onError={(err) => {
            toast({
              title: "PayPal payment failed",
              description: "Please try again or use a different payment method.",
              variant: "destructive",
            });
          }}
        />
      )}
    </div>
  );
};

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [selectedVet, setSelectedVet] = useState<string>('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [basePrice, setBasePrice] = useState(49);

  // 🔒 Block direct access if no state passed from consultation form
  if (!location.state) {
    useEffect(() => {
      navigate('/book-consultation', { replace: true });
    }, [navigate]);
    return null;
  }

  const consultationType = location.state?.type || 'Video Consultation';
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onChange',
  });

  const calculatePrice = () => {
    let price = basePrice;
    if (appliedCoupon) {
      if (appliedCoupon.type === 'percentage') {
        price = price * (1 - appliedCoupon.discount / 100);
      } else {
        price = price - appliedCoupon.discount;
      }
    }
    return Math.max(price, 0);
  };

  const applyCoupon = () => {
    const coupon = validCoupons[couponCode as keyof typeof validCoupons];
    if (coupon) {
      setAppliedCoupon(coupon);
      toast({
        title: "Coupon applied!",
        description: coupon.description,
      });
    } else {
      toast({
        title: "Invalid coupon",
        description: "Please check your coupon code and try again.",
        variant: "destructive",
      });
    }
  };

  const onSubmit = (data: CheckoutFormData) => {
    if (!captchaToken) {
      toast({
        title: "Captcha required",
        description: "Please complete the captcha verification.",
        variant: "destructive",
      });
      return;
    }

    if (!selectedVet) {
      toast({
        title: "Veterinarian required",
        description: "Please select a veterinarian.",
        variant: "destructive",
      });
      return;
    }

    setStep(2);
  };

  const handlePaymentSuccess = (payment: any) => {
    const bookingData = {
      bookingId: 'VLP-' + Date.now(),
      ...getValues(),
      selectedVet: veterinarians.find(v => v.id === selectedVet),
      payment,
      totalAmount: calculatePrice(),
      appliedCoupon,
      bookingDate: new Date().toISOString(),
      zoomLink: `https://us04web.zoom.us/j/${Math.floor(Math.random() * 1000000000)}?pwd=test`,
      meetLink: `https://meet.google.com/test-${Math.random().toString(36).substr(2, 9)}`,
    };

    localStorage.setItem('lastBooking', JSON.stringify(bookingData));
    navigate('/consultation-confirmation', { state: bookingData });
  };

  const handleSessionExpire = () => {
    toast({
      title: "Session expired",
      description: "Your booking session has expired. Please start over.",
      variant: "destructive",
    });
    navigate('/book-consultation');
  };

  if (step === 2) {
    return (
      <Elements stripe={stripePromise}>
        <PayPalScriptProvider options={{ 
          clientId: "test",
          currency: "USD" 
        }}>
          <div className="min-h-screen bg-background">
            <Navigation />
            <div className="pt-20 pb-16 px-4">
              <div className="container mx-auto max-w-4xl">
                <div className="mb-8">
                  <CheckoutTimer onExpire={handleSessionExpire} />
                  <Button variant="ghost" onClick={() => setStep(1)}>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Details
                  </Button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <CreditCard className="w-5 h-5" />
                          Payment Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <PaymentForm 
                          onSuccess={handlePaymentSuccess}
                          amount={calculatePrice()}
                          formData={getValues()}
                        />
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <Card>
                      <CardHeader>
                        <CardTitle>Order Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between">
                          <span>{consultationType}</span>
                          <span>${basePrice}</span>
                        </div>
                        {appliedCoupon && (
                          <div className="flex justify-between text-green-600">
                            <span>Coupon ({couponCode})</span>
                            <span>-${(basePrice - calculatePrice()).toFixed(2)}</span>
                          </div>
                        )}
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total</span>
                          <span>${calculatePrice().toFixed(2)}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PayPalScriptProvider>
      </Elements>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <CheckoutTimer onExpire={handleSessionExpire} />
            <Link to="/book-consultation">
              <Button variant="ghost">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Services
              </Button>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Complete Your Booking</h1>
            <p className="text-muted-foreground">Fill out the form below to schedule your {consultationType}</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                
                {/* Pet Owner Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Your Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        {...register('firstName')}
                        className={errors.firstName ? 'border-red-500' : ''}
                      />
                      {errors.firstName && (
                        <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        {...register('lastName')}
                        className={errors.lastName ? 'border-red-500' : ''}
                      />
                      {errors.lastName && (
                        <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...register('email')}
                        className={errors.email ? 'border-red-500' : ''}
                      />
                      {errors.email && (
                        <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        {...register('phone')}
                        className={errors.phone ? 'border-red-500' : ''}
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Pet Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      Pet Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="petName">Pet Name *</Label>
                      <Input
                        id="petName"
                        {...register('petName')}
                        className={errors.petName ? 'border-red-500' : ''}
                      />
                      {errors.petName && (
                        <p className="text-sm text-red-500 mt-1">{errors.petName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="petType">Pet Type *</Label>
                      <Select onValueChange={(value) => setValue('petType', value)}>
                        <SelectTrigger className={errors.petType ? 'border-red-500' : ''}>
                          <SelectValue placeholder="Select pet type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dog">Dog</SelectItem>
                          <SelectItem value="cat">Cat</SelectItem>
                          <SelectItem value="bird">Bird</SelectItem>
                          <SelectItem value="rabbit">Rabbit</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.petType && (
                        <p className="text-sm text-red-500 mt-1">{errors.petType.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="petBreed">Breed</Label>
                      <Input id="petBreed" {...register('petBreed')} />
                    </div>
                    <div>
                      <Label htmlFor="petAge">Age *</Label>
                      <Input
                        id="petAge"
                        placeholder="e.g., 2 years, 6 months"
                        {...register('petAge')}
                        className={errors.petAge ? 'border-red-500' : ''}
                      />
                      {errors.petAge && (
                        <p className="text-sm text-red-500 mt-1">{errors.petAge.message}</p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="symptoms">Describe your pet's symptoms *</Label>
                      <Textarea
                        id="symptoms"
                        placeholder="Please describe what you've noticed about your pet's health or behavior..."
                        {...register('symptoms')}
                        className={errors.symptoms ? 'border-red-500' : ''}
                      />
                      {errors.symptoms && (
                        <p className="text-sm text-red-500 mt-1">{errors.symptoms.message}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Consultation Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Consultation Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="preferredDate">Preferred Date *</Label>
                      <Input
                        id="preferredDate"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        {...register('preferredDate')}
                        className={errors.preferredDate ? 'border-red-500' : ''}
                      />
                      {errors.preferredDate && (
                        <p className="text-sm text-red-500 mt-1">{errors.preferredDate.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="preferredTime">Preferred Time *</Label>
                      <Select onValueChange={(value) => setValue('preferredTime', value)}>
                        <SelectTrigger className={errors.preferredTime ? 'border-red-500' : ''}>
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">Morning (8AM - 12PM)</SelectItem>
                          <SelectItem value="afternoon">Afternoon (12PM - 5PM)</SelectItem>
                          <SelectItem value="evening">Evening (5PM - 9PM)</SelectItem>
                          <SelectItem value="asap">As soon as possible</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.preferredTime && (
                        <p className="text-sm text-red-500 mt-1">{errors.preferredTime.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="urgency">Urgency Level *</Label>
                      <Select onValueChange={(value) => setValue('urgency', value)}>
                        <SelectTrigger className={errors.urgency ? 'border-red-500' : ''}>
                          <SelectValue placeholder="Select urgency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="routine">Routine Check-up</SelectItem>
                          <SelectItem value="mild">Mild Concern</SelectItem>
                          <SelectItem value="moderate">Moderate Concern</SelectItem>
                          <SelectItem value="urgent">Urgent (within 24h)</SelectItem>
                          <SelectItem value="emergency">Emergency (ASAP)</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.urgency && (
                        <p className="text-sm text-red-500 mt-1">{errors.urgency.message}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Veterinarian Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle>Select Your Veterinarian</CardTitle>
                    <CardDescription>Choose from our licensed professionals</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {veterinarians.map((vet) => (
                        <div 
                          key={vet.id}
                          className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                            selectedVet === vet.id ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                          }`}
                          onClick={() => setSelectedVet(vet.id)}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center">
                              <User className="w-8 h-8 text-primary-foreground" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold">{vet.name}</h3>
                              <p className="text-sm text-muted-foreground">{vet.specialization}</p>
                              <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400">★</span>
                                  ))}
                                  <span className="text-sm text-muted-foreground ml-1">{vet.rating}</span>
                                </div>
                                <Badge variant="outline" className="text-xs">{vet.availability}</Badge>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-primary">${vet.price}</div>
                              <div className="text-xs text-muted-foreground">{vet.experience}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Captcha */}
                <Card>
                  <CardContent className="pt-6">
                    <ReCAPTCHA
                      sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                      onChange={setCaptchaToken}
                      theme="light"
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary Sidebar */}
              <div>
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span>{consultationType}</span>
                      <span>${basePrice}</span>
                    </div>
                    
                    {/* Coupon Section */}
                    <div className="space-y-2">
                      <Label>Coupon Code</Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter coupon code"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        />
                        <Button type="button" variant="outline" onClick={applyCoupon}>
                          Apply
                        </Button>
                      </div>
                      {appliedCoupon && (
                        <div className="text-sm text-green-600">
                          ✓ {appliedCoupon.description}
                        </div>
                      )}
                    </div>

                    {appliedCoupon && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>-${(basePrice - calculatePrice()).toFixed(2)}</span>
                      </div>
                    )}

                    <Separator />
                    
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>${calculatePrice().toFixed(2)}</span>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={!captchaToken || !selectedVet}
                    >
                      Proceed to Payment
                      <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                    </Button>

                    <div className="text-xs text-muted-foreground text-center">
                      <Shield className="w-4 h-4 inline mr-1" />
                      Secure checkout • 256-bit SSL encryption
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
