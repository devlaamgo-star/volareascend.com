import { Navigation } from '@/components/ui/navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Shield, Utensils, Activity, AlertTriangle, Clock } from 'lucide-react';

export default function DogCareTips() {
  const tipCategories = [
    {
      title: "Nutrition & Feeding",
      icon: Utensils,
      tips: [
        {
          title: "Balanced Diet Essentials",
          description: "Provide high-quality dog food appropriate for your pet's age, size, and activity level.",
          importance: "High"
        },
        {
          title: "Feeding Schedule",
          description: "Maintain consistent meal times - typically 2 meals per day for adult dogs.",
          importance: "Medium"
        },
        {
          title: "Healthy Treats",
          description: "Limit treats to 10% of daily calories and choose nutritious options.",
          importance: "Medium"
        }
      ]
    },
    {
      title: "Exercise & Activity",
      icon: Activity,
      tips: [
        {
          title: "Daily Exercise",
          description: "Most dogs need 30 minutes to 2 hours of exercise daily, depending on breed.",
          importance: "High"
        },
        {
          title: "Mental Stimulation",
          description: "Provide puzzle toys and training sessions to keep your dog mentally engaged.",
          importance: "Medium"
        },
        {
          title: "Age-Appropriate Activities",
          description: "Adjust exercise intensity based on your dog's age and health condition.",
          importance: "Medium"
        }
      ]
    },
    {
      title: "Health & Safety",
      icon: Shield,
      tips: [
        {
          title: "Regular Vet Checkups",
          description: "Schedule annual wellness exams and keep vaccinations up to date.",
          importance: "High"
        },
        {
          title: "Dental Care",
          description: "Brush teeth regularly and provide dental chews to prevent periodontal disease.",
          importance: "Medium"
        },
        {
          title: "Parasite Prevention",
          description: "Use veterinarian-recommended flea, tick, and heartworm prevention.",
          importance: "High"
        }
      ]
    },
    {
      title: "Emergency Care",
      icon: AlertTriangle,
      tips: [
        {
          title: "Know the Signs",
          description: "Learn to recognize symptoms that require immediate veterinary attention.",
          importance: "High"
        },
        {
          title: "Emergency Kit",
          description: "Keep a first aid kit with bandages, antiseptic, and emergency contacts.",
          importance: "Medium"
        },
        {
          title: "Quick Response",
          description: "Have your vet's contact info and nearest emergency clinic details readily available.",
          importance: "High"
        }
      ]
    }
  ];

  const warningSignsData = [
    "Difficulty breathing or excessive panting",
    "Vomiting or diarrhea lasting more than 24 hours",
    "Loss of appetite for more than 2 days",
    "Lethargy or sudden behavior changes",
    "Difficulty urinating or defecating",
    "Pale gums or excessive drooling",
    "Swollen abdomen or difficulty walking"
  ];

  const getImportanceBadgeColor = (importance: string) => {
    switch (importance) {
      case 'High':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      default:
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
    }
  };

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
            Essential Dog Care Tips
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Expert advice to keep your furry friend healthy, happy, and thriving. From nutrition to emergency care, 
            we've got you covered with professional veterinary guidance.
          </p>
        </div>
      </section>

      {/* Care Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tipCategories.map((category, index) => (
              <Card key={index} className="p-8 hover:shadow-elegant transition-smooth">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mr-4">
                    <category.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
                </div>
                
                <div className="space-y-6">
                  {category.tips.map((tip, tipIndex) => (
                    <div key={tipIndex} className="border-l-4 border-primary/20 pl-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-foreground">{tip.title}</h3>
                        <Badge className={getImportanceBadgeColor(tip.importance)}>
                          {tip.importance}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm">{tip.description}</p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              When to Seek Immediate Care
            </h2>
            <p className="text-muted-foreground">
              Watch for these warning signs that require prompt veterinary attention:
            </p>
          </div>

          <Card className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {warningSignsData.map((sign, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-foreground">{sign}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="p-12 gradient-primary text-primary-foreground">
            <h2 className="text-3xl font-bold mb-4">Need Professional Advice?</h2>
            <p className="text-lg mb-8 opacity-90">
              Our licensed veterinarians are available 24/7 for consultations about your dog's health and well-being.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <a 
                href="/book-consultation" 
                className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-smooth"
              >
                Book a Consultation
              </a>
              <a 
                href="/contact" 
                className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-smooth"
              >
                Contact Us
              </a>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}