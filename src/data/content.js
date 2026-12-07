import { Factory, FlaskConical, Tag, PackageCheck, Truck, Microscope, Citrus, ShieldCheck, Leaf, Handshake, Zap, MapPin, Hotel, Store, Building2, ShoppingCart, Boxes, Sparkles } from 'lucide-react'

export const COMPANY = {
  name: 'Stoneman Food & Beverages Pvt. Ltd.',
  short: 'Stoneman',
  phone: '+91 674 4056931',
  phoneHref: 'tel:+916744056931',
  email: 'admin@stonemanfoodtech.com',
  address: 'Prasanti Vihar, Plot No. 946/2999, IRC Village, Soubhagya Nagar, Baramunda, Bhubaneswar, Odisha 751003',
  mapsQuery: 'Stoneman Food and beverage Pvt Ltd, Baramunda, Bhubaneswar',
}

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Unit', href: '#unit' },
  { label: 'Quality', href: '#quality' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const SERVICES = [
  { icon: Citrus, title: 'Juice & Beverage Manufacturing', text: 'Fruit juices, nectars, fruit drinks and non-carbonated beverages produced in hygienic stainless-steel lines in Bhubaneswar.' },
  { icon: Tag, title: 'Contract & Private Label', text: 'Launch your own beverage brand. We manufacture, fill and pack under your label – flexible batch sizes for startups and established brands.' },
  { icon: FlaskConical, title: 'Recipe Formulation & R&D', text: 'From idea to formula: flavour development, taste trials, shelf-life studies and pilot batches in our in-house R&D lab.' },
  { icon: Citrus, title: 'Fruit Processing', text: 'Pulping, blending and processing of seasonal fruits sourced from Odisha farmers – adding value to local produce.' },
  { icon: PackageCheck, title: 'Bottling & Packaging', text: 'PET bottle filling, sealing, labelling and secondary packing designed for retail, HoReCa and quick-commerce shelves.' },
  { icon: Microscope, title: 'Quality Testing', text: 'Batch-wise checks for taste, Brix, pH and hygiene so every bottle leaving our unit meets food-safety standards.' },
]

export const PROCESS = [
  { step: '01', title: 'Sourcing', text: 'Fresh fruits & food-grade ingredients from trusted Odisha growers and suppliers.' },
  { step: '02', title: 'Washing & Pulping', text: 'Fruits are cleaned, sorted and pulped in stainless-steel equipment.' },
  { step: '03', title: 'Blending & Formulation', text: 'Pulp is blended to the approved recipe with precise Brix & pH control.' },
  { step: '04', title: 'Pasteurisation', text: 'Controlled heat treatment for safety and natural shelf stability.' },
  { step: '05', title: 'Filling & Sealing', text: 'Hygienic hot-fill / bottling, capping and batch coding.' },
  { step: '06', title: 'Packing & Dispatch', text: 'Labelled, packed and dispatched to distributors, retail and B2B partners.' },
]

export const WHY = [
  { icon: MapPin, title: 'Made in Odisha', text: 'A Bhubaneswar-based unit serving Odisha and Eastern India with faster turnaround and lower logistics cost.' },
  { icon: ShieldCheck, title: 'Hygiene First', text: 'Food-grade stainless steel processing, clean-room practices and documented batch records.' },
  { icon: Leaf, title: 'Fruit-forward Recipes', text: 'Real fruit content and recipes built for taste, nutrition and Indian palates.' },
  { icon: Zap, title: 'Tech-driven Operations', text: 'Digital production planning, inventory and quality tracking for consistent output.' },
  { icon: Handshake, title: 'Partner Mindset', text: 'Low minimum order quantities and hands-on support for new beverage brands.' },
  { icon: Factory, title: 'End-to-end Under One Roof', text: 'R&D, processing, bottling and packing – one partner, one point of accountability.' },
]

export const INDUSTRIES = [
  { icon: Sparkles, label: 'Beverage Brands & Startups' },
  { icon: Boxes, label: 'Distributors & Wholesalers' },
  { icon: Hotel, label: 'HoReCa – Hotels, Restaurants, Cafés' },
  { icon: Store, label: 'Retail & Modern Trade' },
  { icon: ShoppingCart, label: 'Quick Commerce & E-commerce' },
  { icon: Building2, label: 'Institutions & Corporate Canteens' },
  { icon: Truck, label: 'Bakery & Food-service' },
]

export const FAQS = [
  { q: 'Where is Stoneman Food & Beverages located?', a: 'Our unit is at Prasanti Vihar, Plot No. 946/2999, IRC Village, Soubhagya Nagar, Baramunda, Bhubaneswar, Odisha 751003.' },
  { q: 'Do you offer contract or private label beverage manufacturing in Odisha?', a: 'Yes. We manufacture fruit juices and non-carbonated beverages for brands under their own label, from recipe to filled and packed bottles.' },
  { q: 'Can you develop a new beverage recipe for my brand?', a: 'Yes. Our R&D lab handles recipe formulation, taste trials, shelf-life studies and pilot batches before scale-up.' },
  { q: 'Who do you supply to?', a: 'We work with beverage brands, distributors and wholesalers, HoReCa businesses, retail and quick-commerce channels, and institutions across Odisha and Eastern India.' },
  { q: 'What is the minimum order quantity?', a: 'MOQs depend on the product and packaging. Share your requirement through the contact form and our team will send a tailored quote.' },
]

export const SERVICE_OPTIONS = [
  'Juice & Beverage Manufacturing',
  'Contract / Private Label',
  'Recipe Formulation & R&D',
  'Distribution / Dealership',
  'Bulk / B2B Supply',
  'Other',
]
