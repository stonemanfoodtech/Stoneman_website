import { Factory, FlaskConical, Tag, PackageCheck, Truck, ShieldCheck, Leaf, Handshake, Zap, MapPin, Hotel, Store, Building2, ShoppingCart, Boxes, Sparkles, Cog, Lightbulb, Snowflake, Droplets, Container, Candy, Cylinder, Thermometer, ClipboardList, LayoutGrid, FileCheck2, Calculator, Wrench, Rocket } from 'lucide-react'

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
  { label: 'Machinery', href: '#machinery' },
  { label: 'Pan-India', href: '#india' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const SERVICES = [
  { icon: Tag, title: 'White Labeling', text: 'Launch your own food or beverage brand without building a factory. We produce, fill and pack ready-to-sell products under your brand name and label.' },
  { icon: Factory, title: 'Contract Manufacturing', text: 'Third-party manufacturing of juices, beverages and food products to your recipe and specifications – flexible batch sizes for startups and established brands.' },
  { icon: FlaskConical, title: 'R&D Support', text: 'Recipe formulation, flavour development, taste trials, shelf-life studies and pilot batches in our in-house lab – from idea to market-ready product.' },
  { icon: Cog, title: 'Machinery & Equipment', text: 'Stainless-steel food processing plants, beverage and soft-drink lines, filling & packaging machines, chocolate, oil extraction and refrigeration equipment.' },
  { icon: Lightbulb, title: 'Consultation', text: 'End-to-end guidance for any food & beverage project – feasibility, plant layout, machinery selection, costing, compliance and scale-up.' },
  { icon: PackageCheck, title: 'Packaging & Quality Testing', text: 'Bottling, sealing, labelling and secondary packing with batch-wise checks for taste, Brix, pH and hygiene before every dispatch.' },
]

export const MACHINERY = [
  { icon: Container, title: 'Food Processing Plants', text: 'Complete stainless-steel processing plants for fruits, vegetables and food products.' },
  { icon: Droplets, title: 'Juice & Beverage Lines', text: 'Pulping, blending, homogenising and pasteurising systems for juices and drinks.' },
  { icon: Cylinder, title: 'Soft Drink Machinery', text: 'Mixing, carbonation-ready and syrup preparation equipment for beverage units.' },
  { icon: PackageCheck, title: 'Filling & Packaging Machines', text: 'Bottle filling, capping, sealing, labelling and batch-coding machines.' },
  { icon: Candy, title: 'Chocolate Machines', text: 'Chocolate melting, tempering and coating machines for confectionery units.' },
  { icon: Thermometer, title: 'Oil Extraction Machines', text: 'Oil expellers and extraction equipment for edible oil processing.' },
  { icon: Snowflake, title: 'Refrigeration Equipment', text: 'Chillers, cold rooms and refrigeration systems for storage and processing.' },
  { icon: Wrench, title: 'Installation & Service', text: 'Supply, installation, commissioning, operator training and after-sales support.' },
]

export const CONSULTING = [
  { icon: ClipboardList, title: 'Project feasibility & DPR', text: 'Market, product and investment assessment with a detailed project report.' },
  { icon: LayoutGrid, title: 'Plant layout & machinery selection', text: 'Right-sized process flow, layout and equipment list for your capacity and budget.' },
  { icon: FileCheck2, title: 'Food safety & licensing guidance', text: 'Support with hygiene practices, documentation and licensing requirements.' },
  { icon: Calculator, title: 'Product costing & pricing', text: 'Recipe costing, packaging cost and margin planning for retail and B2B.' },
  { icon: Rocket, title: 'Launch & scale-up', text: 'From pilot batch to commercial production, distribution and growth.' },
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
  { icon: MapPin, title: 'Made in Odisha, for India', text: 'A Bhubaneswar-based unit supplying clients across India, with Odisha’s fresh produce and strong road, rail and port links.' },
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
  { icon: Lightbulb, label: 'Food Entrepreneurs & New Units' },
]

export const FAQS = [
  { q: 'What services does Stoneman Food & Beverages offer?', a: 'We offer white labeling, contract manufacturing, R&D support, food & beverage machinery and equipment, and consultation for any kind of food and beverage business, from our unit in Bhubaneswar, Odisha.' },
  { q: 'Do you offer white labeling or contract manufacturing in Odisha?', a: 'Yes. We manufacture juices, beverages and food products for brands under their own label, from recipe to filled and packed products ready for sale.' },
  { q: 'Can you develop a new food or beverage recipe for my brand?', a: 'Yes. Our R&D team handles recipe formulation, taste trials, shelf-life studies and pilot batches before scale-up.' },
  { q: 'Do you supply food processing machinery and equipment?', a: 'Yes. We supply food processing plants, juice and beverage lines, soft drink machinery, filling and packaging machines, chocolate machines, oil extraction machines and refrigeration equipment, with installation and support.' },
  { q: 'I want to start a food or beverage unit. Can you help?', a: 'Yes. Our consultation covers feasibility, project report, plant layout, machinery selection, costing, licensing guidance and launch support.' },
  { q: 'Do you work with clients outside Odisha?', a: 'Yes. Stoneman is an Odisha-based manufacturing unit serving brands, distributors and entrepreneurs across India – from white labeling and contract manufacturing to machinery supply and consultation.' },
  { q: 'Where is Stoneman Food & Beverages located?', a: 'Our unit is at Prasanti Vihar, Plot No. 946/2999, IRC Village, Soubhagya Nagar, Baramunda, Bhubaneswar, Odisha 751003.' },
]

export const SERVICE_OPTIONS = [
  'White Labeling',
  'Contract Manufacturing',
  'R&D Support',
  'Machinery & Equipment',
  'Consultation',
  'Distribution / Bulk Supply',
  'Other',
]
