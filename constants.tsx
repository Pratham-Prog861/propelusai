import { 
  Code, Smartphone, Megaphone, Filter, 
  Mail, Shield, Rocket, Zap, PenTool,
  TrendingUp, Clock, DollarSign, Users
} from "lucide-react";
import { ServiceItem, PricingTier, Testimonial, UseCase, CaseStudy, FAQItem } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    title: "Website Development",
    description: "Custom, AI-enhanced websites that convert visitors to customers automatically.",
    icon: Code,
    color: "text-propelus-primary",
    category: "Development"
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform apps built with intelligent user flow prediction.",
    icon: Smartphone,
    color: "text-propelus-secondary",
    category: "Development"
  },
  {
    title: "LinkedIn Marketing",
    description: "Automated content generation and engagement strategies for B2B growth.",
    icon: Megaphone,
    color: "text-pink-500",
    category: "Marketing"
  },
  {
    title: "Lead Gen Funnels",
    description: "Smart funnels that adapt to user behavior in real-time.",
    icon: Filter,
    color: "text-propelus-warning",
    category: "Marketing"
  },
  {
    title: "Custom Email Domains",
    description: "Professional infrastructure with AI-powered deliverability optimization.",
    icon: Mail,
    color: "text-propelus-success",
    category: "Infrastructure"
  },
  {
    title: "Cybersecurity",
    description: "Proactive threat detection using advanced machine learning models.",
    icon: Shield,
    color: "text-red-500",
    category: "Security"
  }
];

export const USE_CASES: UseCase[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn Content',
    icon: PenTool,
    description: 'Turn a rough idea into a viral post.',
    promptTemplate: "Write a professional, engaging LinkedIn post about this topic. Use a tone that is authoritative yet accessible. Include 3 relevant hashtags. Topic: "
  },
  {
    id: 'landing-page',
    label: 'Landing Page Copy',
    icon: Rocket,
    description: 'Generate high-converting headlines.',
    promptTemplate: "Generate a hero section headline, subheadline, and primary CTA for a landing page about: "
  },
  {
    id: 'email',
    label: 'Cold Outreach',
    icon: Mail,
    description: 'Draft personalized intro emails.',
    promptTemplate: "Write a cold outreach email to a potential B2B client offering this service. Keep it under 150 words. Service: "
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    price: 49,
    description: "Perfect for solopreneurs and early-stage startups.",
    features: [
      "AI Website Builder",
      "Basic Analytics",
      "5 AI Content Generations/mo",
      "Community Support"
    ],
    buttonText: "Start Free Trial"
  },
  {
    name: "Growth",
    price: 129,
    description: "Everything you need to scale your business operations.",
    features: [
      "Advanced Funnel Logic",
      "Unlimited AI Generations",
      "Priority Email Support",
      "Custom Domain Integration",
      "Team Collaboration (up to 5)"
    ],
    isPopular: true,
    buttonText: "Get Started"
  },
  {
    name: "Enterprise",
    price: 399,
    description: "Dedicated solutions for large-scale organizations.",
    features: [
      "Dedicated Account Manager",
      "Custom AI Model Fine-tuning",
      "SSO & Advanced Security",
      "API Access",
      "24/7 Phone Support"
    ],
    buttonText: "Contact Sales"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "PropelusAI transformed how we approach marketing. The AI tools saved us 15 hours per week.",
    author: "Rajesh Kumar",
    role: "Founder",
    company: "TechStart India"
  },
  {
    quote: "The website builder is intuitive, but the lead generation funnels are where the real magic happens.",
    author: "Sarah Jenkins",
    role: "CMO",
    company: "GrowthFlow"
  },
  {
    quote: "Enterprise-grade security with the simplicity of a notepad. Exactly what we needed.",
    author: "David Chen",
    role: "CTO",
    company: "SecureNet"
  },
  {
    quote: "I was skeptical about AI automation, but the results speak for themselves. Revenue is up 40%.",
    author: "Elena Rodriguez",
    role: "Director of Sales",
    company: "GlobalVentures"
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "techflow",
    company: "TechFlow Solutions",
    industry: "SaaS / B2B",
    title: "Scaling Lead Generation by 300%",
    challenge: "TechFlow was struggling with manual lead qualification. Their sales team spent 20 hours a week just filtering bad data, leading to burnout and missed opportunities.",
    solution: "We implemented PropelusAI's automated funnel architecture. The system now qualifies leads instantly based on behavior and interaction data, only passing high-intent prospects to sales.",
    metrics: [
      { label: "Lead Volume", value: "+300%", icon: TrendingUp },
      { label: "Time Saved", value: "20hrs/wk", icon: Clock },
      { label: "Revenue", value: "+$50k", icon: DollarSign }
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    reverse: false
  },
  {
    id: "greenleaf",
    company: "GreenLeaf Organics",
    industry: "E-commerce",
    title: "From Local Shop to Global Brand",
    challenge: "GreenLeaf had great products but a slow, outdated website. They were losing 60% of mobile traffic due to poor performance and confusing navigation.",
    solution: "PropelusAI rebuilt their platform using our AI-driven design system. We optimized for mobile-first conversion and automated their customer engagement sequences.",
    metrics: [
      { label: "Mobile Conversion", value: "+145%", icon: Smartphone },
      { label: "Bounce Rate", value: "-40%", icon: TrendingUp },
      { label: "New Customers", value: "15k+", icon: Users }
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    reverse: true
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How is PropelusAI different from ChatGPT or generic AI tools?",
    answer: "PropelusAI isn't just a chatbot; it's a complete business operating system. We combine specialized AI models fine-tuned for marketing, sales, and development with integrated infrastructure like hosting, custom domains, and analytics. You don't just get text generation; you get executed tasks."
  },
  {
    question: "Do I need technical skills to use the platform?",
    answer: "Not at all. Our platform is designed for founders, not just developers. The AI handles the heavy lifting—coding websites, setting up DNS records, writing complex funnel logic—while you control the strategy through a simple, conversational interface."
  },
  {
    question: "Is my business data secure?",
    answer: "Absolutely. We adhere to enterprise-grade security standards (SOC 2 Type II compliant). Your data is encrypted at rest and in transit, and we never use your proprietary business data to train our public models without your explicit permission."
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer: "Yes, we believe in earning your business every month. There are no long-term lock-in contracts for our Starter and Growth plans. You can upgrade, downgrade, or cancel directly from your dashboard at any time."
  },
  {
    question: "What happens during the free trial?",
    answer: "You get full access to the features included in the Starter plan for 14 days. You can build a website, generate content, and test our automation tools. No credit card is required to start, so you can explore risk-free."
  }
];