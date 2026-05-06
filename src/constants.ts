/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const BUSINESS_INFO = {
  name: "I AM FIT Gym",
  shortName: "I AM FIT",
  location: "12 P.S.S.D.C Rd, Magodo Phase 2, Ikeja, Lagos",
  phone: "0916 997 6308",
  whatsapp: "2349169976308",
  email: "info@iamfitmagodo.com",
  mapsLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.2662095906233!2d3.3768!3d6.6138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b9278f3c4c9b9%3A0x1d3b9278f3c4c9b9!2sMagodo%20Phase%202!5e0!3m2!1sen!2sng!4v1620312345678!5m2!1sen!2sng",
  whatsappLink: "https://wa.me/2349169976308?text=Hello%20I%20AM%20FIT%20Gym,%20I%20would%20like%20to%20get%20a%20membership%20with%20your%20gym%20today.",
};

export const SERVICES = [
  {
    title: "Boxing & MMA",
    description: "Unleash your inner warrior with our gritty boxing sessions and high-intensity combat training.",
    icon: "ShieldAlert",
  },
  {
    title: "Personal Training",
    description: "Tailored coaching from Lagos's most educated fitness experts to fast-track your results.",
    icon: "UserCheck",
  },
  {
    title: "Healthy Juice Bar",
    description: "Refuel with our signature 'AM FIT Orange' and other fresh, cold-pressed nutrients.",
    icon: "Coffee",
  },
  {
    title: "Weight Training",
    description: "Modern equipment for serious builders. No excuses, just gains in an urban environment.",
    icon: "Dumbbell",
  },
  {
    title: "Cardio Hustle",
    description: "Endurance training designed for the high-energy pace of Lagos life.",
    icon: "Activity",
  },
  {
    title: "Group Energy",
    description: "Join the tribe in our legendary group sessions with urban graffiti-style vibes.",
    icon: "Users",
  },
  {
    title: "Stretching Area",
    description: "Dedicated recovery zones to ensure you're always ready for the next workout.",
    icon: "StretchHorizontal",
  },
  {
    title: "Nutrition Plans",
    description: "Urban meal prepping advice to stay fit while dominating the Lagos hustle.",
    icon: "Apple",
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: "Basic",
    price: "25,000",
    period: "Month",
    features: ["Gym floor access", "Locker access", "Qualified trainers", "Standard hours"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "40,000",
    period: "Month",
    features: ["All-day access", "Group classes", "1x Personal training session", "Juice bar discount"],
    highlight: true,
  },
  {
    name: "Elite",
    price: "75,000",
    period: "Month",
    features: ["All-day access", "dedicated locker", "Unlimited PT sessions", "Free 'AM FIT Orange' daily"],
    highlight: false,
  },
];

export const TRAINERS = [
  {
    name: "Coach Tobi",
    role: "Head Specialist",
    specialty: "Boxing & Tactical Strength",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Coach Ife",
    role: "Elite Sculptor",
    specialty: "Weight Loss & Aesthetics",
    image: "https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Coach Chidi",
    role: "Energy Lead",
    specialty: "HIIT & Urban Cardio",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  },
];

export const REVIEWS = [
  {
    name: "Olakunle S.",
    text: "Stamina improved by 40% in one week! The energy here is infectious.",
    rating: 5,
  },
  {
    name: "Blessing R.",
    text: "Well-educated coaches and the graffiti walls make every session a movie.",
    rating: 5,
  },
  {
    name: "Emeka J.",
    text: "Best gym in Magodo. The healthy juice bar is exactly what I needed after training.",
    rating: 5,
  },
];

export const FAQS = [
  {
    q: "How much is membership?",
    a: "Our monthly plans start from ₦25,000 for Basic access. We offer Pro and Elite tiers for more features.",
  },
  {
    q: "Do you have a juice bar?",
    a: "Yes! Our 'AM FIT' Juice Bar serves fresh, cold-pressed juices to help you refuel instantly.",
  },
  {
    q: "Are the coaches certified?",
    a: "Absolutely. Our coaches are highy educated and specialized in boxing, strength, and urban fitness.",
  },
  {
    q: "Do you offer boxing sessions?",
    a: "Yes, boxing is one of our flagship services with dedicated training areas and expert coaches.",
  },
];

export const OPENING_HOURS = [
  { day: "Mon–Fri", hours: "06:30 AM – 09:30 PM" },
  { day: "Saturday", hours: "08:00 AM – 06:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 04:00 PM" },
];
