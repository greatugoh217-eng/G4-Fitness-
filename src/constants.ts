/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const BUSINESS_INFO = {
  name: "G4 Fitness Center",
  shortName: "G4 Fitness",
  location: "Akure, Ondo State, Nigeria",
  phone: "0906 824 1494",
  whatsapp: "2349068241494",
  email: "info@g4fitness.com",
  whatsappLink: "https://wa.me/2349068241494?text=Hello%20G4%20Fitness%20Center,%20I%20would%20like%20to%20get%20a%20membership%20with%20your%20gym%20today.",
};

export const SERVICES = [
  {
    title: "Weight Loss",
    description: "Strategic programs designed to help you shed pounds and keep them off with metabolic conditioning.",
    icon: "Scale",
  },
  {
    title: "Strength Training",
    description: "Built for elite power. Our weight floor is equipped for everything from beginner to pro lifter.",
    icon: "Dumbbell",
  },
  {
    title: "Cardio Zone",
    description: "Modern treadmills and cycling machines to boost your heart health and endurance.",
    icon: "Activity",
  },
  {
    title: "Group Fitness",
    description: "High-energy classes that push you to your limits within a supportive community.",
    icon: "Users",
  },
  {
    title: "Yoga & Wellness",
    description: "Find your balance and improve flexibility in our serene wellness studio.",
    icon: "StretchHorizontal",
  },
  {
    title: "HIIT Sessions",
    description: "Fast-paced, high-intensity intervals for maximum fat burn and athletic performance.",
    icon: "Zap",
  }
];

export const MEMBERSHIP_PLANS = [
  {
    name: "Daily",
    price: "1,500",
    period: "Day",
    features: ["Full gym access", "One-day pass", "Locker access"],
    highlight: false,
  },
  {
    name: "Basic",
    price: "15,000",
    period: "Month",
    features: ["Gym floor access", "Locker access", "Qualified trainers", "Standard hours"],
    highlight: true,
  },
  {
    name: "Pro",
    price: "25,000",
    period: "Month",
    features: ["All-day access", "Group classes", "1x Personal training session", "Recovery zone access"],
    highlight: false,
  },
];

export const TRAINERS = [
  {
    name: "Coach David",
    role: "Head Specialist",
    specialty: "Bodybuilding & Strength",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Coach Sarah",
    role: "Wellness Lead",
    specialty: "Yoga & HIIT",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Coach Segun",
    role: "Tactical Coach",
    specialty: "Boxing & Fat Loss",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
  },
];

export const REVIEWS = [
  {
    name: "Segun A.",
    text: "The best gym in Akure. The equipment is modern and the coaches really know their stuff.",
    rating: 5,
  },
  {
    name: "Amaka O.",
    text: "Found my community here. The group classes are intense but so fun!",
    rating: 5,
  },
  {
    name: "Tunde W.",
    text: "Professional environment. I've seen massive progress in just 2 months.",
    rating: 5,
  },
];

export const FAQS = [
  {
    q: "Where are you located in Akure?",
    a: "We are centrally located in Akure, Ondo State. Reach out to us for the exact landmark!",
  },
  {
    q: "Do you have personal trainers?",
    a: "Yes! We have a team of certified professionals ready to guide you on your fitness journey.",
  },
  {
    q: "Is there a daily pay option?",
    a: "Yes, we offer a Daily pass for ₦1,500 if you're just visiting or want to try before you subscribe.",
  },
  {
    q: "What are your opening hours?",
    a: "We are open daily from 07:00 AM to 09:00 PM.",
  },
];

export const OPENING_HOURS = [
  { day: "Daily", hours: "07:00 AM – 09:00 PM" }
];
