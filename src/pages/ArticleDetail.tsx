import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { Link } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';
import { 
  Calendar,
  Clock,
  User,
  ArrowRight,
  Share2,
  Bookmark,
  ChevronLeft,
  Check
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

// Article content data with slugs
const articleContent = {
  'essential-care-tips-for-your-aging-pets-golden-years': {
    id: 1,
    title: 'Essential Care Tips for Your Aging Pet\'s Golden Years',
    slug: 'essential-care-tips-for-your-aging-pets-golden-years',
    category: 'Senior Pet Care',
    author: 'Dr. Maria Santos',
    readTime: '7 min read',
    date: '2024-01-15',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>As our beloved pets age, their needs change significantly. Senior pets require special attention, modified care routines, and early detection of age-related health issues. This comprehensive guide will help you navigate your pet's golden years with confidence.</p>

    <h2>Understanding Senior Pet Life Stages</h2>
    <p>Dogs are generally considered senior around 7-8 years old for larger breeds and 10-12 years for smaller breeds. Cats typically enter their senior years around 11-14 years old. However, individual pets may show signs of aging earlier or later.</p>

    <h2>Key Changes to Expect</h2>
    <h3>Physical Changes</h3>
    <ul>
      <li>Decreased mobility and joint stiffness</li>
      <li>Changes in sleep patterns</li>
      <li>Reduced hearing or vision</li>
      <li>Weight fluctuations</li>
      <li>Graying fur or coat changes</li>
    </ul>

    <h3>Behavioral Changes</h3>
    <ul>
      <li>Increased anxiety or confusion</li>
      <li>Changes in appetite</li>
      <li>Altered bathroom habits</li>
      <li>Less interest in play or exercise</li>
    </ul>

    <h2>Essential Care Adjustments</h2>
    <h3>Diet and Nutrition</h3>
    <p>Senior pets often benefit from:</p>
    <ul>
      <li>High-quality, easily digestible proteins</li>
      <li>Joint-supporting supplements like glucosamine</li>
      <li>Omega-3 fatty acids for cognitive health</li>
      <li>Controlled portions to prevent weight gain</li>
      <li>Increased fiber for digestive health</li>
    </ul>

    <h3>Exercise Modifications</h3>
    <p>While senior pets need less intense exercise, they still require regular activity:</p>
    <ul>
      <li>Shorter, more frequent walks</li>
      <li>Swimming for low-impact exercise</li>
      <li>Gentle stretching and massage</li>
      <li>Mental stimulation through puzzle toys</li>
    </ul>

    <h2>Health Monitoring</h2>
    <p>Senior pets should have veterinary check-ups every 6 months instead of annually. Key areas to monitor include:</p>
    <ul>
      <li>Weight and body condition</li>
      <li>Dental health</li>
      <li>Heart and lung function</li>
      <li>Kidney and liver function</li>
      <li>Cognitive function</li>
    </ul>

    <h2>Creating a Comfortable Environment</h2>
    <p>Make your home senior-pet friendly:</p>
    <ul>
      <li>Provide orthopedic bedding</li>
      <li>Install ramps or steps for easier access</li>
      <li>Ensure good lighting</li>
      <li>Keep food and water easily accessible</li>
      <li>Maintain consistent routines</li>
    </ul>

    <p>Remember, aging is a natural process, but with proper care and attention, you can help your senior pet enjoy their golden years comfortably and happily.</p>
    `
  },
  'building-the-ultimate-pet-emergency-kit-a-vets-checklist': {
    id: 2,
    title: 'Building the Ultimate Pet Emergency Kit: A Vet\'s Checklist',
    slug: 'building-the-ultimate-pet-emergency-kit-a-vets-checklist',
    category: 'Emergency Preparedness',
    author: 'Dr. James Wilson',
    readTime: '6 min read',
    date: '2024-01-12',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Every pet owner should be prepared for emergencies. Whether it's a natural disaster, medical emergency, or unexpected injury, having a well-stocked emergency kit can make the difference between life and death for your beloved companion.</p>

    <h2>Essential Medical Supplies</h2>
    <h3>First Aid Basics</h3>
    <ul>
      <li>Sterile gauze pads (various sizes)</li>
      <li>Medical tape</li>
      <li>Elastic bandages</li>
      <li>Cotton balls and swabs</li>
      <li>Disposable gloves</li>
      <li>Digital thermometer</li>
      <li>Scissors (blunt-tipped)</li>
      <li>Tweezers</li>
    </ul>

    <h3>Medications</h3>
    <ul>
      <li>Current prescription medications (7-day supply minimum)</li>
      <li>Antihistamine (Benadryl - consult vet for dosage)</li>
      <li>Hydrogen peroxide 3% (to induce vomiting if instructed by vet)</li>
      <li>Saline solution for wound cleaning</li>
      <li>Triple antibiotic ointment</li>
      <li>Styptic powder for nail bleeding</li>
    </ul>

    <h2>Important Documents</h2>
    <p>Keep these documents in a waterproof container:</p>
    <ul>
      <li>Vaccination records</li>
      <li>Medical history and current medications</li>
      <li>Veterinarian contact information</li>
      <li>After-hours emergency clinic information</li>
      <li>Poison control hotline numbers</li>
      <li>Pet insurance information</li>
      <li>Recent photos of your pet</li>
      <li>Ownership documents/registration</li>
    </ul>

    <h2>Food and Water Supplies</h2>
    <ul>
      <li>7-day supply of pet food in airtight containers</li>
      <li>7-day supply of water (1 gallon per large dog per day)</li>
      <li>Food and water bowls</li>
      <li>Can opener and plastic lids</li>
      <li>Treats for comfort and motivation</li>
    </ul>

    <h2>Emergency Contacts</h2>
    <p>Program these numbers into your phone and keep written copies:</p>
    <ul>
      <li>Your regular veterinarian</li>
      <li>Nearest emergency veterinary clinic</li>
      <li>ASPCA Animal Poison Control: (888) 426-4435</li>
      <li>Pet Poison Helpline: (855) 764-7661</li>
      <li>Local animal control</li>
      <li>Trusted friend or family member who can help</li>
    </ul>

    <p>Remember: In any emergency, your safety comes first. You can't help your pet if you're injured. Stay calm, assess the situation, and don't hesitate to contact professionals when needed.</p>
    `
  },
  'how-pets-boost-mental-health-the-science-behind-the-bond': {
    id: 3,
    title: 'How Pets Boost Mental Health: The Science Behind the Bond',
    slug: 'how-pets-boost-mental-health-the-science-behind-the-bond',
    category: 'Mental Wellness',
    author: 'Dr. Lisa Chen',
    readTime: '9 min read',
    date: '2024-01-10',
    image: 'https://images.unsplash.com/photo-1548681528-6a5c45b66b42?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>The human-animal bond is more than just companionship—it's a powerful therapeutic relationship with measurable health benefits. Research consistently shows that pet ownership can significantly improve mental health outcomes.</p>

    <h2>The Science of Pet Therapy</h2>
    <p>Studies reveal that interacting with pets releases oxytocin, often called the "love hormone," while simultaneously reducing cortisol levels—the primary stress hormone. This neurochemical response creates a natural antidepressant effect.</p>

    <h2>Mental Health Benefits</h2>
    <h3>Reduced Anxiety and Depression</h3>
    <ul>
      <li>Pet owners show 36% lower rates of depression</li>
      <li>Anxiety levels decrease by up to 68% during pet interactions</li>
      <li>Petting animals releases endorphins and serotonin</li>
      <li>Unconditional love provides emotional stability</li>
    </ul>

    <h3>Enhanced Social Connections</h3>
    <ul>
      <li>Dogs facilitate social interactions during walks</li>
      <li>Pet ownership creates community connections</li>
      <li>Shared pet experiences build relationships</li>
      <li>Reduces feelings of loneliness and isolation</li>
    </ul>

    <h2>Therapeutic Applications</h2>
    <p>Professional therapy settings increasingly incorporate animals:</p>
    <ul>
      <li>Animal-assisted therapy for PTSD</li>
      <li>Emotional support animals in clinical settings</li>
      <li>Service animals for anxiety disorders</li>
      <li>Pet therapy in hospitals and nursing homes</li>
    </ul>

    <h2>Daily Mental Health Support</h2>
    <h3>Routine and Structure</h3>
    <p>Pets provide essential daily structure through feeding schedules, walks, and care routines, which is particularly beneficial for individuals with depression or anxiety.</p>

    <h3>Physical Activity</h3>
    <p>Dog ownership increases physical activity by an average of 69 minutes per week, contributing to improved mood through exercise-induced endorphins.</p>

    <p>The human-animal bond represents one of nature's most powerful therapeutic relationships, offering hope and healing for millions worldwide.</p>
    `
  },
  'caring-for-exotic-pets-what-you-need-to-know': {
    id: 4,
    title: 'Caring for Exotic Pets: What You Need to Know',
    slug: 'caring-for-exotic-pets-what-you-need-to-know',
    category: 'Exotic Pets',
    author: 'Dr. Amanda Rodriguez',
    readTime: '8 min read',
    date: '2024-01-08',
    image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Exotic pets require specialized care that goes far beyond traditional dog and cat ownership. From reptiles to birds, each species has unique environmental, dietary, and medical needs that must be understood before bringing them home.</p>

    <h2>Popular Exotic Pets and Their Needs</h2>
    <h3>Birds</h3>
    <ul>
      <li>Species-specific diets with fresh fruits and vegetables</li>
      <li>Large flight cages with mental stimulation</li>
      <li>Daily social interaction and training</li>
      <li>Specialized avian veterinary care</li>
      <li>Temperature and humidity control</li>
    </ul>

    <h3>Reptiles</h3>
    <ul>
      <li>Precise temperature gradients and UV lighting</li>
      <li>Species-appropriate humidity levels</li>
      <li>Live or frozen prey diets</li>
      <li>Proper substrate and hiding places</li>
      <li>Regular health monitoring</li>
    </ul>

    <p>Exotic pet ownership is a significant commitment requiring extensive research, proper preparation, and ongoing dedication to providing species-appropriate care.</p>
    `
  },
  'the-ultimate-guide-to-pet-proofing-your-home': {
    id: 5,
    title: 'The Ultimate Guide to Pet-Proofing Your Home',
    slug: 'the-ultimate-guide-to-pet-proofing-your-home',
    category: 'Preventive Care',
    author: 'Dr. Michael Thompson',
    readTime: '10 min read',
    date: '2024-01-05',
    image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Creating a safe environment for your pets requires careful attention to potential hazards throughout your home. This comprehensive guide covers room-by-room safety measures to protect your beloved companions.</p>

    <h2>Kitchen Safety</h2>
    <h3>Toxic Foods to Secure</h3>
    <ul>
      <li>Chocolate, coffee, and caffeine products</li>
      <li>Onions, garlic, and chives</li>
      <li>Grapes and raisins</li>
      <li>Xylitol-containing products</li>
      <li>Alcohol and raw dough</li>
    </ul>

    <h2>Living Areas</h2>
    <ul>
      <li>Cover or hide electrical cords</li>
      <li>Use outlet protectors</li>
      <li>Secure heavy furniture to walls</li>
      <li>Remove small decorative objects</li>
      <li>Choose pet-safe plants</li>
    </ul>

    <h2>Emergency Preparedness</h2>
    <p>Keep poison control numbers accessible and maintain a pet first aid kit. Know your emergency vet location and have a plan for quick veterinary transport.</p>
    `
  },
  'raw-vs-kibble-choosing-the-best-diet-for-your-pet': {
    id: 6,
    title: 'Raw vs. Kibble: Choosing the Best Diet for Your Pet',
    slug: 'raw-vs-kibble-choosing-the-best-diet-for-your-pet',
    category: 'Nutrition & Diet',
    author: 'Dr. Sarah Kim',
    readTime: '12 min read',
    date: '2024-01-03',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>The debate between raw and kibble diets has divided pet owners for years. Understanding the benefits and risks of each approach is essential for making informed dietary decisions.</p>

    <h2>Kibble Diet Overview</h2>
    <h3>Advantages</h3>
    <ul>
      <li>Nutritionally balanced and complete</li>
      <li>Convenient and shelf-stable</li>
      <li>Cost-effective for most budgets</li>
      <li>Regulated by AAFCO standards</li>
      <li>Dental benefits from crunchy texture</li>
    </ul>

    <h2>Raw Diet Overview</h2>
    <h3>Advantages</h3>
    <ul>
      <li>Mimics natural ancestral diet</li>
      <li>Fresh, minimally processed ingredients</li>
      <li>Potentially better digestibility</li>
      <li>Customizable to individual needs</li>
    </ul>

    <h3>Risks and Challenges</h3>
    <ul>
      <li>Bacterial contamination concerns</li>
      <li>Nutritional imbalances possible</li>
      <li>Higher cost and time investment</li>
      <li>Food safety handling requirements</li>
    </ul>

    <p>The best diet is one that meets your pet's nutritional needs, fits your lifestyle, and is recommended by your veterinarian.</p>
    `
  },
  'positive-reinforcement-training-building-trust-with-your-pet': {
    id: 7,
    title: 'Positive Reinforcement Training: Building Trust with Your Pet',
    slug: 'positive-reinforcement-training-building-trust-with-your-pet',
    category: 'Behavioral Training',
    author: 'Dr. David Park',
    readTime: '6 min read',
    date: '2024-01-01',
    image: 'https://images.unsplash.com/photo-1601758063890-1167f394febb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Positive reinforcement training builds trust, strengthens bonds, and creates lasting behavioral changes through reward-based methods that respect your pet's emotional well-being.</p>

    <h2>Understanding Positive Reinforcement</h2>
    <p>Positive reinforcement involves adding something desirable immediately after a behavior to increase the likelihood it will be repeated. This science-based approach is both effective and humane.</p>

    <h2>Core Principles</h2>
    <h3>Timing is Everything</h3>
    <ul>
      <li>Reward within 2-3 seconds of the behavior</li>
      <li>Use a marker signal (clicker or verbal "yes")</li>
      <li>Consistent timing builds clear associations</li>
      <li>Late rewards can reinforce wrong behaviors</li>
    </ul>

    <h2>Training Techniques</h2>
    <h3>Luring</h3>
    <p>Use treats to guide your pet into desired positions, then reward and add the command word once the behavior is consistent.</p>

    <h3>Capturing</h3>
    <p>Reward behaviors your pet naturally offers, like sitting or lying down, to reinforce them on command.</p>

    <h2>Common Training Goals</h2>
    <ul>
      <li>Sit, stay, and come when called</li>
      <li>Leash walking without pulling</li>
      <li>Wait at doors and crossings</li>
      <li>Leave it and drop it commands</li>
    </ul>

    <p>Positive reinforcement creates confident, happy pets who eagerly participate in training.</p>
    `
  },
  'winter-pet-care-protecting-your-animals-in-cold-weather': {
    id: 8,
    title: 'Winter Pet Care: Protecting Your Animals in Cold Weather',
    slug: 'winter-pet-care-protecting-your-animals-in-cold-weather',
    category: 'Seasonal Care',
    author: 'Dr. Jennifer Martinez',
    readTime: '5 min read',
    date: '2023-12-28',
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Winter weather presents unique challenges for pet safety and comfort. Proper preparation and awareness can help keep your animals healthy during the coldest months.</p>

    <h2>Temperature Tolerance</h2>
    <h3>Cold-Sensitive Pets</h3>
    <ul>
      <li>Short-haired breeds and small dogs</li>
      <li>Senior pets and very young animals</li>
      <li>Pets with health conditions</li>
      <li>Cats accustomed to indoor living</li>
    </ul>

    <h3>Warning Signs of Cold Stress</h3>
    <ul>
      <li>Shivering and trembling</li>
      <li>Lethargy and weakness</li>
      <li>Seeking warm places constantly</li>
      <li>Difficulty breathing</li>
    </ul>

    <h2>Paw Care</h2>
    <ul>
      <li>Trim hair between toes</li>
      <li>Apply paw balm before outings</li>
      <li>Rinse salt and ice melt off paws</li>
      <li>Check for cuts or irritation</li>
    </ul>

    <h2>Indoor Comfort</h2>
    <ul>
      <li>Provide warm bedding areas</li>
      <li>Keep pets away from space heaters</li>
      <li>Monitor fireplace safety</li>
      <li>Maintain consistent indoor temperature</li>
    </ul>

    <p>With proper precautions, pets can safely enjoy winter activities while staying warm and healthy.</p>
    `
  },
  'managing-multi-pet-households-harmony-and-health': {
    id: 9,
    title: 'Managing Multi-Pet Households: Harmony and Health',
    slug: 'managing-multi-pet-households-harmony-and-health',
    category: 'Behavioral Training',
    author: 'Dr. Emily Foster',
    readTime: '8 min read',
    date: '2023-12-25',
    image: 'https://images.unsplash.com/photo-1601758063890-1167f394febb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Multi-pet households can be wonderfully rewarding but require careful management to ensure all animals receive proper care and live harmoniously together.</p>

    <h2>Introducing New Pets</h2>
    <h3>Gradual Introduction Process</h3>
    <ul>
      <li>Separate initial housing for quarantine</li>
      <li>Scent swapping before visual contact</li>
      <li>Controlled visual introductions</li>
      <li>Supervised interactions in neutral space</li>
    </ul>

    <h2>Resource Management</h2>
    <ul>
      <li>Separate feeding areas</li>
      <li>Individual food bowls</li>
      <li>Multiple litter boxes for cats</li>
      <li>Individual sleeping areas</li>
    </ul>

    <h2>Health Management</h2>
    <ul>
      <li>Individual health records</li>
      <li>Synchronized vaccination schedules</li>
      <li>Regular parasite prevention</li>
      <li>Quarantine protocols for illness</li>
    </ul>

    <p>Successful multi-pet households require patience, planning, and ongoing attention to each pet's individual needs.</p>
    `
  },
  'the-importance-of-regular-dental-care-for-pets': {
    id: 10,
    title: 'The Importance of Regular Dental Care for Pets',
    slug: 'the-importance-of-regular-dental-care-for-pets',
    category: 'Preventive Care',
    author: 'Dr. Robert Lewis',
    readTime: '4 min read',
    date: '2023-12-22',
    image: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Dental health is crucial for your pet's overall wellbeing, yet it's often overlooked by pet owners. Poor oral hygiene can lead to serious health problems beyond the mouth.</p>

    <h2>Why Dental Care Matters</h2>
    <ul>
      <li>Periodontal disease affects 80% of dogs by age 3</li>
      <li>Bacteria can enter bloodstream</li>
      <li>Potential damage to heart, liver, and kidneys</li>
      <li>Pain and difficulty eating</li>
    </ul>

    <h2>Signs of Dental Problems</h2>
    <ul>
      <li>Bad breath beyond normal pet odor</li>
      <li>Yellow or brown tartar buildup</li>
      <li>Red, swollen, or bleeding gums</li>
      <li>Difficulty chewing or eating</li>
    </ul>

    <h2>Home Dental Care</h2>
    <ul>
      <li>Use pet-specific toothpaste only</li>
      <li>Start slowly with finger brushing</li>
      <li>Gradually introduce pet toothbrush</li>
      <li>Aim for daily brushing</li>
    </ul>

    <h2>Professional Dental Care</h2>
    <ul>
      <li>Annual dental exams</li>
      <li>Professional cleaning under anesthesia</li>
      <li>Dental X-rays when needed</li>
      <li>Treatment of dental diseases</li>
    </ul>

    <p>Regular dental care is essential for your pet's long-term health and quality of life.</p>
    `
  },
  'understanding-pet-allergies-symptoms-and-solutions': {
    id: 11,
    title: 'Understanding Pet Allergies: Symptoms and Solutions',
    slug: 'understanding-pet-allergies-symptoms-and-solutions',
    category: 'Preventive Care',
    author: 'Dr. Karen White',
    readTime: '10 min read',
    date: '2023-12-20',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Pet allergies are more common than many owners realize. Understanding how to identify, manage, and treat allergic reactions can significantly improve your pet's quality of life.</p>

    <h2>Common Types of Pet Allergies</h2>
    <h3>Environmental Allergies</h3>
    <ul>
      <li>Pollen from trees, grasses, and weeds</li>
      <li>Dust mites and household dust</li>
      <li>Mold spores</li>
      <li>Cigarette smoke</li>
    </ul>

    <h3>Food Allergies</h3>
    <ul>
      <li>Chicken, beef, and lamb proteins</li>
      <li>Wheat, corn, and soy</li>
      <li>Dairy products</li>
      <li>Artificial additives and preservatives</li>
    </ul>

    <h2>Symptoms to Watch For</h2>
    <ul>
      <li>Excessive scratching or licking</li>
      <li>Red, inflamed skin</li>
      <li>Hair loss or hot spots</li>
      <li>Ear infections</li>
      <li>Digestive upset</li>
    </ul>

    <h2>Treatment Options</h2>
    <ul>
      <li>Allergy testing to identify triggers</li>
      <li>Environmental management</li>
      <li>Hypoallergenic diets</li>
      <li>Medications for symptom control</li>
      <li>Immunotherapy for severe cases</li>
    </ul>

    <p>Working with your veterinarian to identify and manage allergies can provide significant relief for your pet.</p>
    `
  },
  'summer-safety-preventing-heatstroke-and-dehydration': {
    id: 12,
    title: 'Summer Safety: Preventing Heatstroke and Dehydration',
    slug: 'summer-safety-preventing-heatstroke-and-dehydration',
    category: 'Seasonal Care',
    author: 'Dr. Thomas Green',
    readTime: '7 min read',
    date: '2023-12-18',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    content: `
    <p>Hot weather can be dangerous for pets, who are more susceptible to heatstroke than humans. Understanding the risks and taking preventive measures can save your pet's life.</p>

    <h2>Signs of Heatstroke</h2>
    <ul>
      <li>Excessive panting or difficulty breathing</li>
      <li>Drooling and increased salivation</li>
      <li>Lethargy and weakness</li>
      <li>Vomiting or diarrhea</li>
      <li>Loss of coordination</li>
      <li>Red or pale gums</li>
    </ul>

    <h2>Prevention Strategies</h2>
    <h3>Exercise and Activity</h3>
    <ul>
      <li>Walk during cooler morning and evening hours</li>
      <li>Limit exercise duration on hot days</li>
      <li>Provide plenty of water breaks</li>
      <li>Avoid hot pavement that can burn paws</li>
    </ul>

    <h3>Environment</h3>
    <ul>
      <li>Never leave pets in parked vehicles</li>
      <li>Provide adequate shade outdoors</li>
      <li>Ensure access to fresh water at all times</li>
      <li>Use cooling mats or vests for high-risk pets</li>
    </ul>

    <h2>Emergency First Aid</h2>
    <p>If you suspect heatstroke:</p>
    <ul>
      <li>Move pet to cool, shaded area immediately</li>
      <li>Apply cool (not cold) water to paws and belly</li>
      <li>Offer small amounts of cool water</li>
      <li>Contact veterinarian immediately</li>
      <li>Transport to emergency clinic if severe</li>
    </ul>

    <h2>High-Risk Pets</h2>
    <ul>
      <li>Brachycephalic (flat-faced) breeds</li>
      <li>Senior pets and very young animals</li>
      <li>Overweight or obese pets</li>
      <li>Pets with heart or respiratory conditions</li>
      <li>Thick-coated breeds</li>
    </ul>

    <p>Prevention is always better than treatment when it comes to heat-related illness. Stay vigilant and prioritize your pet's safety during hot weather.</p>
    `
  }
};

const ArticleDetail = () => {
  const { slug } = useParams();
  const articleSlug = slug || '';
  const article = articleContent[articleSlug as keyof typeof articleContent];
  const [isSaved, setIsSaved] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: article?.title,
      text: article?.title,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        toast({
          title: "Shared successfully!",
          description: "Article shared successfully.",
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link copied!",
          description: "Article link copied to clipboard.",
        });
      } catch (error) {
        console.error('Error copying to clipboard:', error);
        toast({
          title: "Share failed",
          description: "Unable to share article. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    const savedArticles = JSON.parse(localStorage.getItem('savedArticles') || '[]');
    
    if (!isSaved) {
      savedArticles.push(articleSlug);
      localStorage.setItem('savedArticles', JSON.stringify(savedArticles));
      toast({
        title: "Article saved!",
        description: "Article added to your saved list.",
      });
    } else {
      const updatedSaved = savedArticles.filter((slug: string) => slug !== articleSlug);
      localStorage.setItem('savedArticles', JSON.stringify(updatedSaved));
      toast({
        title: "Article removed",
        description: "Article removed from your saved list.",
      });
    }
  };

  // Check if article is already saved
  useState(() => {
    const savedArticles = JSON.parse(localStorage.getItem('savedArticles') || '[]');
    setIsSaved(savedArticles.includes(articleSlug));
  });

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-20 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
            <Button asChild>
              <Link to="/articles">Back to Articles</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Get random recommended articles
  const allSlugs = Object.keys(articleContent);
  const otherSlugs = allSlugs.filter(s => s !== articleSlug);
  const recommendedSlugs = otherSlugs.sort(() => 0.5 - Math.random()).slice(0, Math.min(2, otherSlugs.length));

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Back Button */}
      <div className="pt-20 px-4">
        <div className="container mx-auto">
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/articles">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back to Articles
            </Link>
          </Button>
        </div>
      </div>

      {/* Article Header */}
      <section className="px-4 pb-8">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-6">
            <Badge variant="secondary" className="mb-4">
              {article.category}
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{article.readTime}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" onClick={handleSave}>
                {isSaved ? <Check className="w-4 h-4 mr-2" /> : <Bookmark className="w-4 h-4 mr-2" />}
                {isSaved ? 'Saved' : 'Save'}
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-video mb-8 rounded-2xl overflow-hidden">
            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Content */}
          <div 
            className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>
      </section>

      {/* Recommended Articles */}
      {recommendedSlugs.length > 0 && (
        <section className="py-16 px-4 bg-accent/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Recommended Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {recommendedSlugs.map((recSlug) => {
                const recArticle = articleContent[recSlug as keyof typeof articleContent];
                return (
                  <Card key={recSlug} className="group hover:shadow-medium transition-smooth cursor-pointer">
                    <Link to={`/article/${recSlug}`}>
                      <div className="aspect-video relative overflow-hidden rounded-t-lg">
                        <img 
                          src={recArticle.image} 
                          alt={recArticle.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                        />
                      </div>
                      <CardHeader className="pb-3">
                        <Badge variant="outline" className="w-fit mb-2 text-xs">
                          {recArticle.category}
                        </Badge>
                        <CardTitle className="text-lg group-hover:text-primary transition-smooth line-clamp-2">
                          {recArticle.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{recArticle.author}</span>
                          <span>{recArticle.readTime}</span>
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ArticleDetail;
