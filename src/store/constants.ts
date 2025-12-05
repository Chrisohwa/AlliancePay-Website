import { AiOutlineCreditCard } from "react-icons/ai";
import { BiDollarCircle } from "react-icons/bi";
import { CiClock2, CiGlobe, CiShop } from "react-icons/ci";
import { FaCode } from "react-icons/fa";
import { FaHandshakeAngle } from "react-icons/fa6";
import {
  FiAward,
  FiGlobe,
  FiLink,
  FiPhone,
  FiSmartphone,
} from "react-icons/fi";
import { GoCreditCard, GoShieldCheck, GoVerified } from "react-icons/go";
import { GrInbox } from "react-icons/gr";
import { IoIosMore } from "react-icons/io";
import {
  IoCodeSlashOutline,
  IoEyeOutline,
  IoLayersOutline,
  IoLocationOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { LuHeadset, LuShieldCheck, LuShoppingCart } from "react-icons/lu";
import { MdMailOutline, MdOutlineHeadsetMic } from "react-icons/md";
import { PiHeadset, PiUsersThreeBold } from "react-icons/pi";
import {
  RiBankLine,
  RiBuildingLine,
  RiLightbulbLine,
  RiHandHeartLine,
  RiPlugLine,
  RiRocketLine,
  RiTestTubeLine,
  RiToolsFill,
  RiUserStarLine,
  RiBookOpenLine,
  RiCodeBoxLine,
} from "react-icons/ri";
import { RxLightningBolt } from "react-icons/rx";
import { TbLink } from "react-icons/tb";
import { VscBeaker } from "react-icons/vsc";

export const headers = [
  {
    title: "About Us",
    route: "/about-us",
  },
  {
    title: "Products",
    route: "/products",
  },
  {
    title: "Solutions",
    route: "/solutions",
  },
  {
    title: "Developers",
    route: "/developers",
  },
  {
    title: "Pricing",
    route: "/pricing",
  },
  {
    title: "Partners",
    route: "/partners",
  },
  {
    title: "Contact Us",
    route: "/contact-us",
  },
];

export const clients = [
  "/assets/img94.png",
  "/assets/img5.png",
  "/assets/img12.png",
  "/assets/img6.png",
  "/assets/img8.png",
  "/assets/img9.png",
  "/assets/img10.png",
  "/assets/img95.png",
  "/assets/img13.png",
  "/assets/img96.png",
  "/assets/img14.png",
  "/assets/img15.png",
];

export const features = [
  {
    id: 1,
    title: "Direct API Integration",
    desc: "Full control and seamless management within your platform.",
    img: "/assets/img91.png",
    icon: IoLayersOutline,
  },
  {
    id: 2,
    title: "Hosted Checkout",
    desc: "Secure, optimized pages for quick cusotmer payments.",
    img: "/assets/img92.png",
    icon: LuShoppingCart,
  },
  {
    id: 3,
    title: "Payment Links",
    desc: "Simple, no-code links for instant transactions",
    img: "/assets/img93.png",
    icon: FiLink,
  },
];

export const trust = [
  {
    title: "₦2.5B+",
    img: "/assets/img22.png",
    color: "#DBEAFE",
    desc: "Processed monthly",
  },
  {
    title: "15,000+",
    img: "/assets/img23.png",
    color: "#DCFCE7",
    desc: "Active businesses",
  },
  {
    title: "20+",
    img: "/assets/img24.png",
    color: "#F3E8FF",
    desc: "African countries",
  },
  {
    title: "99.9%",
    img: "/assets/img22.png",
    color: "#DBEAFE",
    desc: "Uptime guaranteed",
  },
];

export const stacks = [
  { title: "Shopify", img: "/assets/img32.png" },
  { title: "WooCommmerce", img: "/assets/img27.png" },
  { title: "React", img: "/assets/img28.png" },
  { title: "Flutter", img: "/assets/img29.png" },
  { title: "Laravel", img: "/assets/img30.png" },
  { title: "Django", img: "/assets/img31.png" },
];

export const footer = [
  {
    title: "Products",
    sub: [
      { title: "Card Payments", route: "/products" },
      { title: "Bank Transfers", route: "/products" },
      // { title: "Payment Links", route: "/products" },
      {
        title: "API Integration",
        route: "https://alliance-pay.readme.io/docs/introduction",
      },
    ],
  },

  {
    title: "Solutions",
    sub: [
      { title: "For Startups", route: "/solutions" },
      {
        title: "For Enterprise",
        route: "/pricing",
      },
      {
        title: "For Developers",
        route: "/developers",
      },
      {
        title: "For E-commerce",
        route: "/solutions",
      },
    ],
  },
  {
    title: "Company",
    sub: [
      { title: "About Us", route: "/about-us" },
      {
        title: "Careers",
        route: "https://www.linkedin.com/company/alliancepay/",
      },
      { title: "Partners", route: "/partners" },
    ],
  },
  {
    title: "Contact",
    sub: [
      { title: "Help Center", route: "mailto:info@alliancepay.io" },
      {
        title: "Documentation",
        route: "https://alliance-pay.readme.io/docs/introduction",
      },
      { title: "Contact Us", route: "/contact-us" },
    ],
  },
];

export const extras = [
  { title: "Privacy Policy", route: "/privacy-policy" },
  { title: "Terms of Service", route: "/terms&conditions" },
  { title: "Merchant Agreement", route: "/terms&conditions" },
  // { title: "Cookie Policy", route: "" },
];

export const cardFeats = [
  {
    title: "✔ Wide Coverage",
    desc: "Accept payments across all major card networks — Mastercard, VISA, and Verve — ensuring your customers always have a way to pay.",
    img: "/assets/img36.png",
    color: "#0D99FF",
  },
  {
    title: "✔ Local & International Transactions",
    desc: "Expand your reach. From domestic payments in Nigeria to international transactions, AlliancePay bridges the gap between you and your global audience.",
    img: "/assets/img37.png",
    color: "#007FDB",
  },
  {
    title: "✔ Secure & Compliant",
    desc: "We meet the highest security standards, with PCI-DSS compliance and advanced fraud detection, keeping every transaction safe.",
    img: "/assets/img38.png",
    color: "#0061A8",
  },
  {
    title: "✔ Seamless Integration",
    desc: "Our card payment solution plugs effortlessly into your website, mobile app, or POS system — so you can start receiving payments instantly.",
    img: "/assets/img39.png",
    color: "#004475",
  },
  {
    title: "✔ Transparent Pricing",
    desc: "No hidden fees. Just clear, fair rates so you can focus on your business.",
    img: "/assets/img40.png",
    color: "#002642",
  },
];

export const feats = [
  {
    title: "✔ Wide Coverage",
    desc: "Accept payments across all major card networks, ensuring your customers always have a way to pay.",
    img: "/assets/img100.png",
    bg: "#CEE1F8",
    color1: "#121220",
    color2: "#A855F7",
  },
  {
    title: "✔ Local and International Transactions",
    desc: "Expand your reach. From domestic payments in Nigeria to international transactions, AlliancePay bridges the gap between you and your global audience. ",
    img: "/assets/img101.png",
    bg: "#3A86E3",
    color1: "#2563EB",
    color2: "#121220",
  },
  {
    title: "✔ Secure and Compliant",
    desc: "We meet the highest security standards with PCI DSS certification and advanced fraud detection to keep every transaction safe.",
    img: "/assets/img102.png",
    bg: "#1755A1",
    color1: "#002642",
    color2: "#1D88D6",
  },
  {
    title: "✔ Seamless Integration",
    desc: "Connect easily to your website or online channels and start receiving payments instantly — even through chat or social media.",
    img: "/assets/img103.png",
    bg: "#0B2A50",
    color1: "#3A86E3",
    color2: "#8E2FE5",
  },
  {
    title: "✔ Transparent Pricing",
    desc: "No hidden fees. Just clear, fair rates so you can focus on growing your business.",
    img: "/assets/img104.png",
    bg: "#061528",
    color1: "#CEE1F8",
    color2: "#1755A1",
  },
];

export const cardGrid = [
  {
    title: "E-commerce stores wanting to expand sales globally.",
    desc: [
      "Shopping cart integration",
      "Multi-currency support",
      "Fraud protection",
      "Analytics dashboard",
    ],
    icon: "/assets/img42.png",
    img: "/assets/img46.png",
  },
  {
    title:
      "Retail businesses seeking flexible in-store and online payment options.",
    desc: [
      "Vendor management",
      "Commission tracking",
      "Escrow services",
      "Dispute resolution",
    ],
    icon: "/assets/img43.png",
    img: "/assets/img47.png",
  },
  {
    title: "Service providers collecting recurring or one-time payments.",
    desc: [
      "Automated billing",
      "Dunning management",
      "Usage tracking",
      "Plan management",
    ],
    icon: "/assets/img44.png",
    img: "/assets/img48.png",
  },
  {
    title: "Startups and SMEs ready to scale with modern payment solutions.",
    desc: [
      "White-label options",
      "Advanced reporting",
      "Dedicated support",
      "Custom integrations",
    ],
    icon: "/assets/img45.png",
    img: "/assets/img49.png",
  },
];

export const bankGrid = [
  {
    title: "E-commerce platforms looking for fast, low-cost payments.",
    desc: [
      "Shopping cart integration",
      "Multi-currency support",
      "Fraud protection",
      "Analytics dashboard",
    ],
    icon: "/assets/img42.png",
    img: "/assets/img46.png",
  },
  {
    title:
      "Businesses with high transaction volumes needing simplified reconciliation.",
    desc: [
      "Vendor management",
      "Commission tracking",
      "Escrow services",
      "Dispute resolution",
    ],
    icon: "/assets/img43.png",
    img: "/assets/img47.png",
  },
  {
    title: "Subscription services wanting hassle-free recurring transfers.",
    desc: [
      "Automated billing",
      "Dunning management",
      "Usage tracking",
      "Plan management",
    ],
    icon: "/assets/img44.png",
    img: "/assets/img48.png",
  },
  {
    title:
      "Small businesses and startups seeking affordable, trusted payment options.",
    desc: [
      "White-label options",
      "Advanced reporting",
      "Dedicated support",
      "Custom integrations",
    ],
    icon: "/assets/img45.png",
    img: "/assets/img49.png",
  },
];

export const intOptions = [
  {
    title: "Direct API",
    desc: "Full control with our RESTful API endpoints.",
    img: "/assets/img52.png",
    bg: "#DBEAFE",
    color: "#2563EB",
    icon: IoCodeSlashOutline,
    lists: [
      "Complete control",
      "Custom integration",
      "Advanced features",
      "Server-side",
    ],
  },
  {
    title: "Payment Links",
    desc: "No-code solution for quick collection.",
    img: "/assets/img108.png",
    bg: "#DCFCE7",
    color: "#16A34A",
    icon: TbLink,
    lists: [
      "No coding required",
      "Share anywhere",
      "Quick setup",
      "Mobile friendly",
    ],
  },
  {
    title: "Hosted Checkout",
    desc: "Pre-built payment pages you can customize.",
    img: "/assets/img109.png",
    bg: "#F3E8FF",
    color: "#9333EA",
    icon: LuShoppingCart,
    lists: [
      "Pre-built pages",
      "Customizable design",
      "Mbile optimized",
      "Secure hosting",
    ],
  },
];

export const features2 = [
  {
    id: 1,
    title: "Fast Integration",
    desc: "Get started quickly with clear documentation and ready-to-use endpoints.",
    icon: IoSettingsOutline,
  },

  {
    id: 2,
    title: "Full Control",
    desc: "Manage payments, refunds, and transaction data all within your platform.",
    icon: RiBookOpenLine,
  },

  {
    id: 3,
    title: "Developer Support",
    desc: "Access a responsive team and resources when you need help. ",
    icon: RiCodeBoxLine,
  },
];

export const build = [
  {
    title: "API Documentation",
    desc: "Get up and running quickly with clear, detailed guides.",
    icon: RiRocketLine,
    color1: "#10B981",
    color2: "#14B8A6",
  },
  {
    title: "Test Environment",
    desc: "Use our sandbox to test all features before going live",
    icon: VscBeaker,
    color1: "#3B82F6",
    color2: "#06B6D4",
  },
  {
    title: "Developer Support",
    desc: "24/7 technical support from our  expert team ",
    icon: PiHeadset,
    color1: "#A855F7",
    color2: "#EC4899",
  },
];

export const regComp = [
  {
    title: "CBN Regulated",
    desc: "Licensed Payment Solution Service Provider, fully regulated by the Central Bank of Nigeria.",
    img: "/assets/img55.png",
    bg: "#3B82F61A",
    color1: "#3B82F6",
    badge: "License",
    color2: "#60A5FA",
  },
  {
    title: "PCI DSS Certified",
    desc: "Level 1 certified, the highest standard for card data security with advanced encryption and tokenization.",
    bg: "#10B9811A",
    color1: "#10B981",
    badge: "Level 1",
    color2: "#34D399",
    img: "/assets/img56.png",
  },
  {
    title: "ISO 27001 Aligned",
    desc: "Built on global standards for strong information security",
    bg: "#A855F71A",
    color1: "#A855F7",
    badge: "Certified",
    color2: "#C084FC",
    img: "/assets/img57.png",
  },
  {
    title: "NDPR",
    desc: "Compliant with Nigeria's Data Protection Regulation to safeguard user privacy",
    img: "/assets/img58.png",
    bg: "#F973161A",
    color1: "#F97316",
    badge: "Ai-Powered",
    color2: "#FB923C",
  },
  {
    title: "ISO 27031 Aligned",
    desc: "Ensuring business continuity and IT resilience.",
    bg: "#A855F71A",
    color1: "#A855F7",
    color2: "#C084FC",
    badge: "Certified",
    img: "/assets/img57.png",
  },
  {
    title: "ISO 27000 Aligned",
    desc: "Guided by global best practices for data security management.",
    bg: "#A855F71A",
    color1: "#A855F7",
    color2: "#C084FC",
    badge: "Certified",
    img: "/assets/img57.png",
  },
  {
    title: "ISO 27032 Aligned",
    desc: "Strengthening cybersecurity across all operations.",
    bg: "#A855F71A",
    badge: "Certified",
    color1: "#A855F7",
    color2: "#C084FC",
    img: "/assets/img57.png",
  },
  {
    title: "ISO 27017 Aligned",
    desc: "Securing cloud environments with trusted global standards.",
    bg: "#A855F71A",
    color1: "#A855F7",
    badge: "Certified",
    color2: "#C084FC",
    img: "/assets/img57.png",
  },
];

export const reg2 = [
  {
    title: "Security Uptime",
    desc: "Industry Leading",
    metric: "99.9%",
    color: "#34D399",
  },
  {
    title: "Threat Monitoring",
    desc: "Real-time Protection",
    metric: "24/7",
    color: "#60A5FA",
  },
  {
    title: "Fraud Detection",
    desc: "Response Time",
    metric: "<1s",
    color: "#C084FC",
  },
  {
    title: "Data Encryption",
    desc: "End-to-End",
    metric: "100%",
    color: "#FB923C",
  },
];

export const secCert1 = [
  {
    title: "PCI DSS Level 1",
    desc: "The highest level of payment card industry compliance",
    color1: "#10B981",
    color2: "#059669",
    img: "/assets/img56.png",
  },
  {
    title: "CBN Licensed",
    desc: "Central Bank of Nigeria regulated payment provider",
    img: "/assets/img55.png",
    color2: "#3B82F6",
    color1: "#2563EB",
  },
  {
    title: "ISO 27001",
    desc: "International information security management standard",
    color1: "#A855F7",
    color2: "#9333EA",
    img: "/assets/img57.png",
  },
  {
    title: "NDPR",
    desc: "Certified by the National Information Technology Development Agency",
    color1: "#3B82F6",
    color2: "#7E25EB",
    img: "/assets/img55.png",
  },
];

export const secCert = [
  {
    title: "PCI DSS Certified",
    desc: "Level 1 certified, the highest standard for card data security with advanced encryption and tokenization. ",
    color1: "#10B981",
    color2: "#059669",
    img: "/assets/img56.png",
  },
  {
    title: "CBN Regulated",
    desc: "Licensed Payment Solution Service Provider, fully regulated by the Central Bank of Nigeria. ",
    img: "/assets/img55.png",
    color2: "#3B82F6",
    color1: "#2563EB",
  },
  {
    title: "ISO 27001",
    desc: "International information security management standard",
    color1: "#A855F7",
    color2: "#9333EA",
    img: "/assets/img57.png",
  },
];

export const oppo = [
  {
    title: "Technology Partner",
    desc: "Integrate your platform with our payment solutions",
    color1: "#3B82F6",
    color2: "#6366F1",
    icon: FaCode,
  },
  {
    title: "Reseller Partner",
    desc: "Sell AlliancePay solutions to your customer base",
    color1: "#10B981",
    color2: "#14B8A6",
    icon: GrInbox,
  },
  {
    title: "Implementation partner",
    desc: "Help businesses implement our payment solutions",
    color1: "#A855F7",
    color2: "#EC4899",
    icon: RiToolsFill,
  },
];

export const build2 = [
  {
    title: "Quick Start",
    desc: "Get up and running in 5 minutes with our step-by-step guide",
    color1: "#10B981",
    color2: "#14B8A6",
    icon: RiRocketLine,
  },
  {
    title: "Test Environment",
    desc: "Use our sandbox to test all features before going live",
    icon: RiTestTubeLine,
    color1: "#3B82F6",
    color2: "#06B6D4",
  },
  {
    title: "Developer Support",
    desc: "24/7 technical support from our developer",
    color1: "#A855F7",
    color2: "#EC4899",
    icon: LuHeadset,
  },
];

export const read = [
  {
    title: "Bank-Grade Security",
    desc: "256-bit encryption",
    icon: LuShieldCheck,
  },
  {
    title: "Real-Time Monitoring",
    desc: "24/7 threat detection",
    icon: CiClock2,
  },
  { title: "Compliance Ready", desc: "PCI DSS Level 1", icon: GoVerified },
  {
    title: "Expoert Support",
    desc: "Security specialits",
    icon: MdOutlineHeadsetMic,
  },
];

export const read2 = [
  { title: "SOC 2 Compliant", img: "/assets/img64.png" },
  { title: "GDPR Ready", img: "/assets/img65.png" },
  { title: "ISO 27001", img: "/assets/img66.png" },
  { title: "CBN Licensed", img: "/assets/img67.png" },
];

export const purpose = [
  {
    title: "Mission",
    desc: "To form enduring partnerships by delivering very secure payment solutions, backed by a relentless commitment to exceed the expectations of all our customers and partners",
    color1: "#2563EB",
    color2: "#3B82F6",
  },
  {
    title: "Vision",
    desc: "To be the most trusted and innovative payment partner in the payment industry, delivering bespoke solutions to our customers across the globe",
    color1: "#9333EA",
    color2: "#A855F7",
  },
];

export const partner = [
  {
    title: "Bank & Payment Providers",
    icon: RiBankLine,
    desc: "We've teamed up with major banks, payment schemes and mobile-money operators.",
    color1: "#3B82F6",
    color2: "#6366F1",
  },
  {
    title: "Platforms Integrations",
    icon: RiPlugLine,
    desc: "Connects to e-commerce platforms, billing systems, and marketplaces with pre-built plugins and API connectors.",
    color1: "#10B981",
    color2: "#14B8A6",
  },
  {
    title: "Aggregators & Developers",
    icon: FiGlobe,
    desc: "We collaborate with aggregators & developers to shapre the future of payments.",
    color1: "#A855F7",
    color2: "#EC4899",
  },
];

export const impact = [
  {
    title: "$100B+",
    desc: "Annual Volume",
    bg: "#10B98133",
    icon: BiDollarCircle,
    color: "#34D399",
  },
  {
    title: "1M+",
    desc: "Businesses",
    bg: "#3B82F633",
    icon: RiBuildingLine,
    color: "#60A5FA",
  },
  {
    title: "10M+",
    desc: "Jobs Created",
    bg: "#A855F733",
    icon: RiUserStarLine,
    color: "#C084FC",
  },
];

export const values = [
  {
    title: "People First",
    bg: "#3B82F633",
    color: "#fff",
    icon: PiUsersThreeBold,
    desc: "We safeguard every transaction with bank-grade security and maintain the highest standards of data protection.",
  },
  {
    title: "Innovation",
    bg: "#A855F733",
    color: "#C084FC",
    icon: RiLightbulbLine,
    desc: "We continuously push boundaries, embracing new technologies to solve complex payment challenges.",
  },
  {
    title: "Integrity",
    bg: "#10B98133",
    color: "#34D399",
    icon: RiHandHeartLine,
    desc: "We believe everyone deserves access to financial services, regardless of size or location.",
  },
  {
    title: "Passion",
    bg: "#F9731633",
    color: "#34D399",
    icon: RiHandHeartLine,
    desc: "Every decision we make is driven by what best serves our customers and their success.",
  },
  {
    title: "Excellence",
    bg: "#22C55E33",
    color: "#60A5FA",
    icon: GoShieldCheck,
    desc: "We are committed to building sustainable solutions that benefit communities across Africa.",
  },
];

export const values2 = [
  { title: "4.9/5", desc: "Customer Rating", color: "#60A5FA" },
  { title: "99.9%", desc: "Uptime", color: "#C084FC" },
  {
    title: "20 Minutes",
    desc: "Response Time Within Business Hours",
    color: "#34D399",
  },
  { title: "0", desc: "Data Breaches", color: "#FB923C" },
];

export const impacts = [
  {
    title: "100+",
    desc: "Total Partners",
    bg: "#3B82F633",
    color: "#60A5FA",
    icon: RiBankLine,
  },
  {
    title: "25",
    desc: "Countries",
    bg: "#A855F733",
    color: "#C084FC",
    icon: FiGlobe,
  },
  {
    title: "500+",
    desc: "Integrations",
    bg: "#10B98133",
    color: "#34D399",
    icon: FiLink,
  },
  {
    title: "15+",
    desc: "Certifications",
    bg: "#F9731633",
    color: "#FB923C",
    icon: FiAward,
  },
];

export const conf = [
  { title: "5 min", desc: "Setup Time", color: "#60A5FA" },
  { title: "99.9%", desc: "Uptime", color: "#C084FC" },
  { title: "6+", desc: "SDKs", color: "#4ADE80" },
];

export const conf2 = [
  { title: "5 min", desc: "Setup Time", color: "#34D399" },
  { title: "99.9%", desc: "Uptime", color: "#60A5FA" },
  { title: "6+", desc: "SDKs", color: "#C084FC" },
];

export const prio = [
  { title: "99.9%", desc: "Uptime SLA Time", color: "#34D399" },
  { title: "24/7", desc: "Monitoring", color: "#60A5FA" },
  { title: "256-bit", desc: "Encryption", color: "#C084FC" },
];

export const empower = [
  {
    title: "10,000+",
    desc: "Businesses",
    icon: RiBuildingLine,
    color: "#60A5FA",
  },
  { title: "25+", desc: "Countries", icon: CiGlobe, color: "#C084FC" },
  {
    title: "$2.5B+",
    desc: "Processed",
    icon: BiDollarCircle,
    color: "#34D399",
  },
  {
    title: "200+",
    desc: "Team Members",
    icon: PiUsersThreeBold,
    color: "#FB923C",
  },
];

export const connects = [
  {
    title: "Easy",
    color: "#34D399",
  },
  {
    title: "Responsive",
    color: "#60A5FA",
  },
  {
    title: "Secured",
    color: "#C084FC",
  },
];

export const connectssss = [
  {
    title: "No Hidden Fees",
    desc: "What you see is what you pay",
    color: "#6BA5EA",
    bg: "#3B82F633",
    icon: LuShieldCheck,
  },
  {
    title: "Instant Setup",
    desc: "Start accessing payments today",
    color: "#D9B4FD",
    bg: "#A855F733",
    icon: CiClock2,
  },
  {
    title: "Global Reach",
    desc: "Accepts payments worldwide",
    color: "#09E2BA",
    bg: "#10B98133",
    icon: FiGlobe,
  },
];

export const eco = [
  {
    title: "Payment Providers",
    desc: "Banks, card networks, nd digital wallets",
    color1: "#3B82F6",
    color2: "#6366F1",
    icon: AiOutlineCreditCard,
    sub: ["VISA", "MasterCard", "CBN", "EcoBank", "Zenith"],
  },
  {
    title: "E-commerce",
    desc: "Online stores and marketplace platforms",
    color1: "#10B981",
    color2: "#14B8A6",
    icon: CiShop,
    sub: ["Shopify", "WooCommerce", "Magento", "Jumia", "Konga", "PayPal"],
  },
  {
    title: "Telcos",
    desc: "Mobile network operators and fintech",
    color1: "#A855F7",
    color2: "#EC4899",
    icon: FiSmartphone,
    sub: ["MTN", "Globacom", "Airtel"],
  },
  {
    title: "Developers",
    desc: "Developer tools and community resources",
    color1: "#F97316",
    color2: "#EF4444",
    icon: FaCode,
    sub: ["API Documents", "Payment Links", "Direct API", "Hosted Checkouts"],
  },
];

export const bene = [
  {
    title: "Revenue Sharing",
    desc: "Competitive revenue sharing models with transparent reporting",
    icon: BiDollarCircle,
  },
  {
    title: "Dedicated Support",
    desc: "24/7 technical support and partnership management",
    icon: LuHeadset,
  },
  {
    title: "Go-to-Market",
    desc: "Joint marketing initiatives and co-selling opportunities",
    icon: RiRocketLine,
  },
];

export const opts = [
  {
    title: "Direct API",
    desc: "Want full control over your payment experience?\n Integrate directly with AlliancePay's RESTful API and manage everything from payments to transaction data right inside your platform.\nIt's flexible, seamless, and built to fit the way your business works.",

    color1: "#3B82F6",
    color2: "#06B6D4",
    icon: FaCode,
  },
  {
    title: "Payment Links",
    desc: "Need a quick way to get paid?\n With AlliancePay Payment Links, you can create and share payment links instantly, no website or coding required.\n Send them via email, chat, or social media and start collecting payments in minutes.\n It's easy, flexible, and perfect for businesses on the move.",

    color1: "#10B981",
    color2: "#14B8A6",
    icon: TbLink,
  },
  {
    title: "Hosted Checkout",
    desc: "Keep it simple and secure with AlliancePay Hosted Checkout.\n In just a few clicks, your customers can complete payments on our optimized, secure page.\nFast, safe, and designed to help you get paid without stress.",

    color1: "#A855F7",
    color2: "#EC4899",
    icon: AiOutlineCreditCard,
  },
];

export const power = [
  {
    title: "Card Payments",
    desc: "Accept Mastercard, Visa, and Verve globally.",
    icon: GoCreditCard,
    img: "/assets/img88.png",
  },
  {
    title: "Bank Transfers",
    desc: "Get paid instantly through virtual accounts.",
    icon: RiBankLine,
    img: "/assets/img89.png",
  },
  {
    title: "More Payment Options",
    desc: "Expanding to give customers even more ways to pay.",
    icon: IoIosMore,
    img: "/assets/img90.png",
  },
];

export const choose = [
  {
    title: "Easier",
    bg: "#DBEAFE",
    color: "#1C6AC7",
    icon: RxLightningBolt,
    desc: "Designed to make payments effortless.",
  },
  {
    title: "Supportive",
    bg: "#D8FDF7",
    color: "#04715D",
    icon: LuHeadset,
    desc: "Our team is here for you, always",
  },
  {
    title: "Secure",
    bg: "#F7F0FF",
    color: "#9938FA",
    icon: LuShieldCheck,
    desc: "Trusted and compliant technology protecting every transaction",
  },
];

export const connectss = [
  {
    title: "Email",
    desc: "info@alliancepay.io",
    route: "mailto:info@alliancepay.io",
    bg: "#DBEAFE",
    color: "#1C6AC7",
    icon: MdMailOutline,
  },
  {
    title: "Phone",
    desc: "+234 906 842 0133",
    route: "tel:+2349068420133",
    bg: "#D8FDF7",
    color: "#04715D",
    icon: FiPhone,
  },
  {
    title: "Office",
    desc: "200C Muri Okunola Street, Victoria Island, Lagos, Nigeria",
    bg: "#F7F0FF",
    color: "#9938FA",
    icon: IoLocationOutline,
  },
];

export const secure = [
  {
    title: "Bank-Grade Security",
    icon: LuShieldCheck,
    desc: "256-bit encryption",
  },
  { title: "Compliance Ready", icon: GoVerified, desc: "PCI DSS Level 1" },
  {
    title: "Dedicated Support",
    icon: MdOutlineHeadsetMic,
    desc: "Highly Responsive",
  },
];

export const features3 = [
  {
    id: 1,
    title: "Businesses",
    bg: "#3B82F633",
    color: "#9DC3F1",
    desc: "Start accepting payments with our simple integration",
    img: "/assets/img97.png",
    icon: RiBuildingLine,
    btnColor: "#2563EB",
    btn: "Get Started",
    route: "https://merchant.alliancepay.cloud/signup",
  },
  {
    id: 2,
    title: "Developers",
    bg: "#A855F733",
    color: "#D9B4FD",
    desc: "Build with our APIs and join our developer community",
    img: "/assets/img98.png",
    icon: FaCode,
    btnColor: "#9938FA",
    btn: "View Docs",
    route: "https://alliance-pay.readme.io/reference",
  },
  {
    id: 3,
    title: "Partners",
    bg: "#023B318F",
    color: "#D8FDF7",
    desc: "Explore partnership opportunities and grow together",
    img: "/assets/img99.png",
    icon: FaHandshakeAngle,
    btnColor: "#07AC8E",
    btn: "Partner With Us",
    route: "/partners",
  },
];

export const connectsss = [
  {
    title: "Email",
    desc: "info@alliancepay.io",
    route: "mailto:info@alliancepay.io",
    bg: "#10B981",
    color: "#059669",
    icon: MdMailOutline,
  },
  {
    title: "Phone",
    desc: "+234 906 842 0133",
    route: "tel:+2349068420133",
    bg: "#A855F7",
    color: "#9333EA",
    icon: FiPhone,
  },
  {
    title: "Office",
    desc: "200C Muri Okunola Street, Victoria Island, Lagos, Nigeria",
    bg: "#3B82F6",
    color: "#7E25EB",
    icon: IoLocationOutline,
  },
];

export const teams = [
  {
    title: "Kamsi Okafor",
    jd: "Founder",
    desc: "A visionary leader with 10+ years' experience in finance, strategy, and global capital markets, Kamsi is the Founder of AlliancePay and drives Transalliance Group's multi-sector growth, leveraging his background in financial consulting and operational leadership to align investments and unlock long-term value.",
    img: "/assets/img112.png",
  },
  {
    title: "Afam Obodozie",
    jd: "Managing Director",
    desc: "Afam is the Managing Director of AlliancePay, bringing over 10 years of strategic leadership experience from high-growth firms like Jumia and Sujimoto. He drives AlliancePay's expansion roadmap within Transalliance, using data-driven insights, market intelligence, and strategic partnerships to unlock scalable growth and investor value.",
    img: "/assets/img113.png",
  },
  {
    title: "Mayowa Igunbor",
    jd: "Chief People & Communications Officer",
    desc: "Mayowa is the Chief People & Communications Officer at AlliancePay, with nearly 20 years of experience in financial services. A certified HR professional, she leads talent strategy, culture transformation, and brand communications—driving organisational effectiveness, employee engagement, and investor confidence across the business.",
    img: "/assets/img114.png",
  },
  {
    title: "Femi Adedipe",
    jd: "Chief Financial Officer",
    desc: "Oluwafemi is the Chief Financial Officer at AlliancePay. A Chartered Accountant with over 13 years of experience across Scotia Bank, the Central Bank of Nigeria, and UHY. She leads strategic finance, applying advanced forecasting, forensic auditing, and cross-sector insights to ensure financial integrity, risk management, and investor transparency.",
    img: "/assets/img115.png",
  },
  {
    title: "Petra Nwaoyo",
    jd: "Head, Products & Partnerships",
    desc: "Petra is the Head of Products & Partnerships at AlliancePay, a certified product leader with nearly a decade of experience building fintech and SaaS solutions across Africa and the UK. She drives product innovation, partner integrations, and go-to-market strategy—leveraging behavioral insights, cross-platform execution, and data-driven growth to deliver scalable, user-centric financial products.",
    img: "/assets/img116.png",
  },
  {
    title: "Anthony Nwosu",
    jd: "Chief Operation Officer",
    desc: "Anthony is a senior finance executive with over 20 years of experience in banking, treasury, and operations. He leads liquidity management, financial strategy, and investor relations at AlliancePay—leveraging a strong track record from Access Bank, Keystone Bank, and global academic affiliations to drive operational excellence and capital efficiency.",
    img: "/assets/img117.png",
  },
  {
    title: "Anselm Fowel",
    jd: "Chief Technology Officer",
    desc: "Anselm is the Chief Technology Officer at AlliancePay, a seasoned tech leader with deep expertise across fintech, banking, and software development. He spearheads digital transformation and product innovation, leveraging agile systems and cloud technologies to deliver scalable, secure, and investor-aligned tech solutions.",
    img: "/assets/img118.png",
  },
  {
    title: "Lovelyn Mark",
    jd: "Chief Compliance Officer",
    desc: "Lovelyn is the Chief Compliance Officer at AlliancePay, a legal and regulatory expert with over 12 years of experience spanning banking, corporate law, and compliance. She ensures legal integrity and regulatory alignment across operations—enabling strategic growth while safeguarding investor interests within robust governance frameworks.",
    img: "/assets/img119.png",
  },
  {
    title: "Olufemi-Ojo Omoniyi",
    jd: "Chief Risk & Intenral Control Officer",
    desc: "Olufemi is the Chief Risk & Internal Control Officer at AlliancePay, a Certified Risk Manager and Business Continuity expert with over 20 years of cross-sector experience. He oversees enterprise risk and internal controls, building resilient systems that strengthen governance, protect assets, and support long-term investor confidence.",
    img: "/assets/img120.png",
  },
  {
    title: "Kenneth Ogbuisi",
    jd: "Head, Growth & Business Development",
    desc: "Kenneth is the Head of Growth & Business Development at AlliancePay, with over a decade of experience spanning fintech, digital banking, and financial services. A proven growth strategist, he drives user acquisition, revenue expansion, and high-value partnerships—leveraging deep market insight, strategic execution, and a strong track record with brands like PalmPay, Fundall, and Xpress Payments to unlock scalable market opportunities.",
    img: "/assets/img121.png",
  },
];

export const trans = [
  {
    title: "Local Transactions",
    desc: "Perfect for business accepting payments within Nigeria",
    price: "1.5%",
    color: "#10B98133",
    bc: "#10B9814D",
    color1: "#3B82F6",
    color2: "#06B6D4",
    color3: "#09E2BA",
    color4: "#09E2BA",
    title2: "Capped at ₦2000",
    desc2: "₦2,000 is the maximum you will ever pay per transaction",
    icon: IoLocationOutline,
    icon2: LuShieldCheck,
    sub: ["No hidden fees", "Volume-based pricing"],
  },
  {
    title: "International Transactions",
    desc: "Accept payments from customers worldwide",
    price: "5.5%",
    color: "#CEE1F8",
    bc: "#3B82F64D",
    color1: "#A855F7",
    color2: "#EC4899",
    color3: "#114079",
    color4: "#114079",
    title2: "Multi-currency Support",
    desc2: "Charged in USD by default, with option to settle in Naira",
    icon: FiGlobe,
    icon2: BiDollarCircle,
    sub: ["Accept international cards", "Multi-currency settlement"],
  },
];

export const int = [
  { title: "No setup fees", icon: LuShieldCheck, color: "#09E2BA" },
  { title: "No monthly charges", icon: CiClock2, color: "#6BA5EA" },
  { title: "No hidden costs", icon: IoEyeOutline, color: "#D9B4FD" },
];

export const ques = [
  {
    ques: "Do you offer transaction volume discounts?",
    answer:
      "Yes, merchants who process large volumes enjoy a discount on the transaction fee. Contact Sales to learn more about our volume-based pricing tiers and how you can save more as your business grows.",
  },
  {
    ques: "How much does it cost to integrate AlliancePay?",
    answer: "It's 100% free to integrate AlliancePay!",
  },
  {
    ques: "Are there any hidden fees?",
    answer: "It's 100% free to integrate AlliancePay!",
  },
];
