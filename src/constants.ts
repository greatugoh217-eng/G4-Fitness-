/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const BUSINESS_INFO = {
  name: "G4 Fitness Center",
  shortName: "G4 Fitness",
  location: "House 19 Sam, Olukayode Street, Akure 340212, Ondo, Nigeria",
  phone: "09068241494",
  whatsapp: "2349068241494",
  email: "info@g4fitness.com.ng",
  mapsLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m1m2!1s0x10478ffa8d8e8b91%3A0x6b8f8d8e8b91!2sAkure!5e0!3m2!1sen!2sng!4v1620312345678!5m2!1sen!2sng",
  whatsappLink: "https://wa.me/2349068241494?text=I%20would%20like%20to%20get%20a%20gym%20membership%20today",
};

export const SERVICES = [
  {
    title: "Weight Training",
    description: "Build serious muscle and strength with our professional-grade free weights and machines.",
    icon: "Dumbbell",
  },
  {
    title: "Cardio Training",
    description: "Boost your endurance and heart health with high-end treadmills, rowers, and bikes.",
    icon: "Activity",
  },
  {
    title: "Personal Training",
    description: "One-on-one coaching tailored specifically to your body type and fitness goals.",
    icon: "UserCheck",
  },
  {
    title: "Muscle Building",
    description: "Structured programs designed for hypertrophy and aesthetic physique development.",
    icon: "Zap",
  },
  {
    title: "Weight Loss Coaching",
    description: "Science-backed nutrition and exercise plans to help you shed fat and keep it off.",
    icon: "Scale",
  },
  {
    title: "Group Classes",
    description: "Energetic sessions led by experts to keep you motivated and accountable.",
    icon: "Users",
  },
  {
    title: "Nutrition Advice",
    description: "Personalized meal planning to fuel your workouts and recovery.",
    icon: "Apple",
  },
  {
    title: "Stretching & Recovery",
    description: "Optimize your performance and prevent injury with guided mobility sessions.",
    icon: "StretchHorizontal",
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: "Daily Pass",
    price: "1,500",
    period: "Day",
    features: ["Full gym access", "One-time entry", "Locker access", "Qualified trainers"],
    highlight: false,
  },
  {
    name: "Basic Plan",
    price: "15,000",
    period: "Month",
    features: ["All-day access", "Locker usage", "Standard equipment", "Fitness assessment"],
    highlight: false,
  },
  {
    name: "Standard Plan",
    price: "20,000",
    period: "Month",
    features: ["All-day access", "Locker usage", "Group classes", "1x PT session/month", "Fitness assessment"],
    highlight: true,
  },
  {
    name: "Premium Plan",
    price: "35,000",
    period: "Month",
    features: ["All-day access", "Dedicated locker", "Unlimited classes", "4x PT sessions/month", "Nutrition plan"],
    highlight: false,
  },
];

export const TRAINERS = [
  {
    name: "Coach David",
    role: "Strength Coach",
    specialty: "Bodybuilding & Powerlifting",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Coach Sarah",
    role: "Cardio Specialist",
    specialty: "HIIT & Weight Loss",
    image: "https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Coach Emeka",
    role: "Nutrition Coach",
    specialty: "Meal Planning & Wellness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Coach Joy",
    role: "Personal Trainer",
    specialty: "Female Fitness & Toning",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
  },
];

export const REVIEWS = [
  {
    name: "Ayodele O.",
    text: "The best gym in Akure. Clean environment and solid equipment.",
    rating: 5,
  },
  {
    name: "Nathy N.",
    text: "Very professional trainers and affordable packages.",
    rating: 5,
  },
  {
    name: "Victor A.",
    text: "Perfect place for weight loss and muscle gain.",
    rating: 5,
  },
  {
    name: "Deborah K.",
    text: "Motivating atmosphere and quality machines.",
    rating: 5,
  },
  {
    name: "Tolu M.",
    text: "Good location, great people, amazing results.",
    rating: 5,
  },
  {
    name: "Samuel E.",
    text: "I’ve been here for months and love the progress.",
    rating: 5,
  },
];

export const FAQS = [
  {
    q: "How much is membership?",
    a: "Our monthly plans range from ₦15,000 for Basic to ₦35,000 for Premium. We also have a daily pass for ₦1,500.",
  },
  {
    q: "Do you offer personal training?",
    a: "Yes! We have certified trainers available for one-on-one sessions tailored to your specific goals.",
  },
  {
    q: "Is there a daily pass?",
    a: "Yes, you can pay ₦1,500 for a single day of full access to our facilities.",
  },
  {
    q: "Do beginners join?",
    a: "Absolutely! We welcome all fitness levels and provide guidance to ensure beginners train safely and effectively.",
  },
  {
    q: "Do you have female trainers?",
    a: "Yes, we have female coaches who specialize in various fitness disciplines including toning and weight loss.",
  },
];

export const OPENING_HOURS = [
  { day: "Monday", hours: "07:00 AM – 09:00 PM" },
  { day: "Tuesday", hours: "07:00 AM – 09:00 PM" },
  { day: "Wednesday", hours: "07:00 AM – 09:00 PM" },
  { day: "Thursday", hours: "07:00 AM – 09:00 PM" },
  { day: "Friday", hours: "07:00 AM – 09:00 PM" },
  { day: "Saturday", hours: "08:00 AM – 09:00 PM" },
  { day: "Sunday", hours: "Closed" },
];
