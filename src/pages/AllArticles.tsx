import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { 
  Search,
  Clock,
  User,
  ArrowRight,
  Heart,
  Shield,
  Pill,
  Stethoscope,
  Activity,
  BookOpen,
  Lightbulb,
  Award
} from 'lucide-react';

// Function to create URL-friendly slugs
const createSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim();
};

const AllArticles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [showLoadMore, setShowLoadMore] = useState(true);
  const [displayCount, setDisplayCount] = useState(6);

  const categories = [
    'All Categories',
    'Senior Pet Care',
    'Emergency Preparedness',
    'Mental Wellness',
    'Exotic Pets',
    'Preventive Care',
    'Nutrition & Diet',
    'Behavioral Training',
    'Seasonal Care'
  ];

  const allArticles = [
    {
      id: 1,
      title: 'Essential Care Tips for Your Aging Pet\'s Golden Years',
      description: 'Discover how to keep your senior pet comfortable, healthy, and happy with specialized care routines, diet adjustments, and early detection strategies for age-related conditions.',
      category: 'Senior Pet Care',
      author: 'Dr. Maria Santos',
      readTime: '7 min read',
      date: '2024-01-15',
      featured: true,
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 2,
      title: 'Building the Ultimate Pet Emergency Kit: A Vet\'s Checklist',
      description: 'Be prepared for any pet emergency with our comprehensive guide to essential supplies, medications, and important documents every pet owner should have ready.',
      category: 'Emergency Preparedness',
      author: 'Dr. James Wilson',
      readTime: '6 min read',
      date: '2024-01-12',
      featured: true,
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 3,
      title: 'How Pets Boost Mental Health: The Science Behind the Bond',
      description: 'Explore the fascinating research on how pet ownership reduces stress, anxiety, and depression while improving overall mental wellness and social connections.',
      category: 'Mental Wellness',
      author: 'Dr. Lisa Chen',
      readTime: '9 min read',
      date: '2024-01-10',
      featured: true,
      image: 'https://images.unsplash.com/photo-1548681528-6a5c45b66b42?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 4,
      title: 'Caring for Exotic Pets: What You Need to Know',
      description: 'From birds to reptiles, learn the unique care requirements, dietary needs, and health considerations for exotic pet companions.',
      category: 'Exotic Pets',
      author: 'Dr. Amanda Rodriguez',
      readTime: '8 min read',
      date: '2024-01-08',
      featured: false,
      image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 5,
      title: 'The Ultimate Guide to Pet-Proofing Your Home',
      description: 'Comprehensive strategies to create a safe environment for your pets, identifying potential hazards and implementing protective measures.',
      category: 'Preventive Care',
      author: 'Dr. Michael Thompson',
      readTime: '10 min read',
      date: '2024-01-05',
      featured: false,
      image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 6,
      title: 'Raw vs. Kibble: Choosing the Best Diet for Your Pet',
      description: 'Navigate the complex world of pet nutrition with evidence-based insights on different feeding approaches and their health implications.',
      category: 'Nutrition & Diet',
      author: 'Dr. Sarah Kim',
      readTime: '12 min read',
      date: '2024-01-03',
      featured: false,
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 7,
      title: 'Positive Reinforcement Training: Building Trust with Your Pet',
      description: 'Master effective training techniques that strengthen your bond while addressing behavioral challenges through positive methods.',
      category: 'Behavioral Training',
      author: 'Dr. David Park',
      readTime: '6 min read',
      date: '2024-01-01',
      featured: false,
      image: 'https://images.unsplash.com/photo-1601758063890-1167f394febb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 8,
      title: 'Winter Pet Care: Protecting Your Animals in Cold Weather',
      description: 'Essential tips for keeping your pets safe, warm, and healthy during the colder months, including paw care and indoor activities.',
      category: 'Seasonal Care',
      author: 'Dr. Jennifer Martinez',
      readTime: '5 min read',
      date: '2023-12-28',
      featured: false,
      image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 9,
      title: 'Managing Multi-Pet Households: Harmony and Health',
      description: 'Strategies for maintaining peace, preventing conflicts, and ensuring each pet receives proper care in multi-pet environments.',
      category: 'Behavioral Training',
      author: 'Dr. Emily Foster',
      readTime: '8 min read',
      date: '2023-12-25',
      featured: false,
      image: 'https://images.unsplash.com/photo-1601758063890-1167f394febb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 10,
      title: 'The Importance of Regular Dental Care for Pets',
      description: 'Why dental health is crucial for your pet\'s overall wellbeing and how to maintain proper oral hygiene at home.',
      category: 'Preventive Care',
      author: 'Dr. Robert Lewis',
      readTime: '4 min read',
      date: '2023-12-22',
      featured: false,
      image: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 11,
      title: 'Understanding Pet Allergies: Symptoms and Solutions',
      description: 'Comprehensive guide to identifying, managing, and treating common allergies in dogs and cats for improved quality of life.',
      category: 'Preventive Care',
      author: 'Dr. Karen White',
      readTime: '10 min read',
      date: '2023-12-20',
      featured: false,
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 12,
      title: 'Summer Safety: Preventing Heatstroke and Dehydration',
      description: 'Essential precautions to keep your pets cool and safe during hot weather, including signs of overheating and first aid.',
      category: 'Seasonal Care',
      author: 'Dr. Thomas Green',
      readTime: '7 min read',
      date: '2023-12-18',
      featured: false,
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    }
  ];

  // Filter and search logic
  const filteredArticles = useMemo(() => {
    let filtered = allArticles;

    // Filter by category
    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [searchTerm, selectedCategory]);

  const featuredArticles = filteredArticles.filter(article => article.featured);
  const regularArticles = filteredArticles.filter(article => !article.featured);
  const displayedRegularArticles = regularArticles.slice(0, displayCount);

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 6);
    if (displayCount + 6 >= regularArticles.length) {
      setShowLoadMore(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="pt-20 pb-16 px-4 bg-gradient-subtle">
        <div className="container mx-auto">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge variant="secondary" className="w-fit mx-auto">
              <BookOpen className="w-4 h-4 mr-2" />
              Health Articles
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Expert pet care <span className="text-gradient-primary">insights</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Stay informed with the latest veterinary advice, health tips, and care guides 
              from our team of licensed professionals.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto mt-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search articles..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-6 h-6 text-secondary" />
            <h2 className="text-2xl font-bold">Featured Articles</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {featuredArticles.map((article) => (
              <Card key={article.id} className="group hover:shadow-large transition-smooth cursor-pointer">
                <Link to={`/article/${createSlug(article.title)}`}>
                  <div className="aspect-video rounded-t-lg relative overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 text-black">
                        Featured
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{article.category}</Badge>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{article.date}</span>
                    </div>
                    <CardTitle className="group-hover:text-primary transition-smooth line-clamp-2">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {article.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Lightbulb className="w-6 h-6 text-secondary" />
            <h2 className="text-2xl font-bold">All Articles</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedRegularArticles.map((article) => (
              <Card key={article.id} className="group hover:shadow-medium transition-smooth cursor-pointer">
                <Link to={`/article/${createSlug(article.title)}`}>
                  <div className="aspect-video rounded-t-lg relative overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {article.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{article.date}</span>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-smooth line-clamp-2">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="text-sm line-clamp-2">
                      {article.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>

          {/* Load More */}
          {showLoadMore && displayCount < regularArticles.length && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" onClick={handleLoadMore}>
                Load More Articles
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 bg-gradient-care">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto space-y-6">
            <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="text-3xl font-bold text-secondary-foreground">
              Stay updated with pet care tips
            </h2>
            <p className="text-secondary-foreground/80">
              Get the latest articles and expert advice delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email" 
                className="bg-white"
              />
              <Button variant="hero">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-secondary-foreground/60">
              Join 10,000+ pet owners who trust our weekly newsletter.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllArticles;
