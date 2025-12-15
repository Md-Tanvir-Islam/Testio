import { 
  FileText, 
  Globe, 
  PenTool, 
  Layout, 
  Facebook, 
  Linkedin, 
  Twitter 
} from 'lucide-react';
import { NavItem, ServiceItem, PricingPlan, PortfolioItem, SocialLink } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'হোম', href: '#home' },
  { label: 'মূল্য নির্ধারণ', href: '#pricing' },
  { label: 'আমাদের সেবা', href: '#services' },
  { label: 'উদাহরণ', href: '#portfolio' },
  { label: 'যোগাযোগ', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: FileText,
    title: 'পেশাদার জীবনবৃত্তান্ত (CV/Resume)',
    description: 'আপনার অভিজ্ঞতা ও দক্ষতা ফুটিয়ে তোলার জন্য অত্যাধুনিক CV ও Resume ডিজাইন।',
  },
  {
    icon: Globe,
    title: 'অনলাইন পোর্টফোলিও ওয়েবসাইট',
    description: 'আপনার কাজের প্রদর্শনের জন্য একটি ব্যক্তিগত, রেসপনসিভ ওয়েবসাইট তৈরি।',
  },
  {
    icon: PenTool,
    title: 'কন্টেন্ট পরিশোধন ও লিখন',
    description: 'আপনার প্রোফাইল, কেস স্টাডি ও বিবরণীর জন্য শক্তিশালী কন্টেন্ট তৈরি ও সম্পাদনা।',
  },
  {
    icon: Layout,
    title: 'প্রিমিয়াম পোর্টফোলিও থিম',
    description: 'বিশেষ ডিজাইনের প্রিমিয়াম থিম, যা আপনার পোর্টফোলিওকে দেবে সম্পূর্ণ অন্যরকম পেশাদারিত্বের ছোঁয়া।',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    title: 'বেসিক পোর্টফোলিও',
    price: '৫০',
    originalPrice: '৫০০',
    description: 'প্রথম ৫০ জন গ্রাহকের জন্য সীমিত সময়ের অফার। দ্রুত শুরু করার জন্য সেরা!',
    features: [
      { text: '১ পাতার মিনি-পোর্টফোলিও', included: true },
      { text: 'সহজ, আধুনিক ডিজাইন', included: true },
      { text: 'মোবাইল ও ডেস্কটপ রেসপনসিভ', included: true },
      { text: 'প্রিমিয়াম থিম ও কাস্টমাইজেশন', included: false },
    ],
    buttonText: '৫০ টাকায় শুরু করুন!',
    isPopular: true,
  },
  {
    title: 'প্রিমিয়াম প্যাকেজ',
    price: 'আলোচনা সাপেক্ষে',
    description: 'সম্পূর্ণ ব্যক্তিগতকৃত ডিজাইন এবং কাস্টম ফাংশনালিটির জন্য যোগাযোগ করুন।',
    features: [
      { text: '১-৫ পাতার সম্পূর্ণ ওয়েবসাইট', included: true },
      { text: 'প্রিমিয়াম থিম ও ইউআই ডিজাইন', included: true },
      { text: 'কাস্টমাইজেশন ও কন্টেন্ট সহায়তা', included: true },
      { text: 'ডোমেইন ও হোস্টিং সেটআপ গাইডেন্স', included: true },
    ],
    buttonText: 'আলোচনা করতে যোগাযোগ করুন',
    isPremium: true,
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: 'ফুল-স্ট্যাক ডেভেলপার পোর্টফোলিও',
    category: 'Developer',
    description: 'প্রযুক্তিগত দক্ষতা এবং সফল প্রকল্পের প্রদর্শন, যা নিয়োগকর্তাদের আকৃষ্ট করবে।',
    imageUrl: 'https://picsum.photos/seed/developer/600/400',
  },
  {
    title: 'ইউএক্স/ইউআই ডিজাইনার পোর্টফোলিও',
    category: 'Designer',
    description: 'কেস স্টাডি এবং সৃজনশীল সমাধানগুলির মাধ্যমে কাজের প্রক্রিয়া প্রদর্শন।',
    imageUrl: 'https://picsum.photos/seed/designer/600/400',
  },
  {
    title: 'ফ্রিল্যান্স লেখক/মার্কেটার',
    category: 'Freelancer',
    description: 'বিভিন্ন ক্লায়েন্টের জন্য সম্পন্ন করা সফল প্রজেক্ট এবং কন্টেন্টগুলির সংগ্রহ।',
    imageUrl: 'https://picsum.photos/seed/writer/600/400',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { icon: Facebook, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Twitter, href: '#' },
];

export const CONTACT_INFO = {
  email: 'info@webfoliobazar.com',
  phone: '+880 1XX-XXXXXXX',
  address: 'ঢাকা, বাংলাদেশ',
};
