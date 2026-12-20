export const BUSINESS = {
  name: "Balaji Infotech – All IT Solutions",
  tagline: "Complete IT, Security & Communication Solutions",
  oneLiner: "One Stop Solution for Your IT & Security Needs",
  contactPerson: "Kiran Sondkar",
  address:
    "Plot No.505 & 506, Shop No. H, Ground Floor, Sai Darshan Apartment, Rameshwar Mitra Mandal, Behind Bank Of Maharashtra, Parvati, Pune, Maharashtra 411009",
  mobileDisplay: "+91 9623007657",
  mobile2Display: "+91 9011904921",
  whatsapp: "919623007657",
  landlineDisplay: "020-24429191",
  email: "balajiinfotech45@gmail.com",
  emailAlt: "kiransonkar04@gmail.com",
  gst: "27CKAPS4893K1ZG",
  pan: "CKAPS4893K",
  siteUrl: "https://balajiinfotechs.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Plot+No.505+506+Sai+Darshan+Apartment+Parvati+Pune+411009",
  social: {
    instagram: "https://www.instagram.com/balajiinfotech45",
    facebook: "https://www.facebook.com/share/1VLMcXfVmA/",
    linkedin: "https://www.linkedin.com/company/balaji-infotech45/",
  },
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Product = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  icon: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "cat-epabx",
    title: "Epabx",
    subtitle: "IP EPABX / Intercom Systems",
    description:
      "IP EPABX / intercom systems for offices, industries, schools, hospitals and commercial buildings — sales, installation, configuration, service and AMC.",
    features: ["IP EPABX", "Intercom", "Installation", "Configuration", "AMC"],
    image: "/assets/images/epabx/epabx_1.jpg",
    imageAlt: "IP EPABX phone system",
    icon: "phone",
  },
  {
    id: "cat-cctv",
    title: "Ip CCTV",
    subtitle: "IP CCTV Camera Setup & Surveillance",
    description:
      "Complete IP CCTV camera setup and surveillance solutions — camera installation, networking, configuration, testing, service and annual maintenance.",
    features: ["Sales", "Installation", "Configuration", "Service", "AMC"],
    image: "/assets/images/cctv/cctv_1.png",
    imageAlt: "IP CCTV cameras",
    icon: "camera",
  },
  {
    id: "cat-face",
    title: "Biometric",
    subtitle: "Face Recognition Biometric Attendance",
    description:
      "Face recognition and biometric attendance systems — hardware supply, installation, configuration, user enrollment, testing, service and maintenance.",
    features: ["Face Recognition", "Biometric", "Attendance", "Installation", "Service"],
    image: "/assets/images/face/face_1.png",
    imageAlt: "Face recognition biometric attendance system",
    icon: "face",
  },
  {
    id: "cat-access",
    title: "Door access control",
    subtitle: "Door Access Control Systems",
    description:
      "Door access control systems — readers, controllers, locks, installation, configuration, testing, service and annual maintenance contracts.",
    features: ["Readers", "Controllers", "Locks", "Configuration", "AMC"],
    image: "/assets/images/access/access_1.jpg",
    imageAlt: "Door access control system",
    icon: "lock",
  },
  {
    id: "cat-videodoor",
    title: "Video Door phone",
    subtitle: "Video Door Phone System",
    description:
      "Video door phone systems — outdoor panels, indoor monitors, wiring, installation, configuration, testing and service for homes, offices and apartments.",
    features: ["Outdoor Panel", "Indoor Monitor", "Wiring", "Installation", "Service"],
    image: "/assets/images/access/access_2.jpg",
    imageAlt: "Video door phone system",
    icon: "video",
  },
  {
    id: "cat-smartdoor",
    title: "Smart Door lock",
    subtitle: "Smart Door Lock Systems",
    description:
      "Smart door locks — biometric, RFID, keypad and app-controlled locks, supply, installation, configuration, user enrollment and service.",
    features: ["Biometric", "RFID", "Keypad", "App Control", "Installation"],
    image: "/assets/images/access/access_3.png",
    imageAlt: "Smart door lock system",
    icon: "key",
  },
  {
    id: "cat-pa",
    title: "P.A. System",
    subtitle: "AHUJA PA System & Public Address",
    description:
      "AHUJA PA systems and public address solutions — amplifiers, speakers, microphones, paging, installation, configuration, service and maintenance.",
    features: ["AHUJA", "Public Address", "Paging", "Installation", "Service"],
    image: "/assets/images/pa/pa_1.jpg",
    imageAlt: "Public address system",
    icon: "speaker",
  },
  {
    id: "cat-firepanel",
    title: "Fire alarm system",
    subtitle: "Ravel / Agni Fire Alarm Panels",
    description:
      "Ravel / Agni fire alarm system panels — supply, installation, configuration, testing, commissioning, service and annual maintenance contracts.",
    features: ["Ravel", "Agni", "Fire Panels", "Installation", "AMC"],
    image: "/assets/images/firepanel/firepanel_1.jpg",
    imageAlt: "Fire alarm control panel",
    icon: "panel",
  },
  {
    id: "cat-ups",
    title: "UPS/inverter",
    subtitle: "UPS / Inverter",
    description:
      "UPS and inverter solutions — supply, installation, configuration, testing, service and annual maintenance for offices, industries, schools, hospitals and buildings.",
    features: ["UPS", "Inverter", "Installation", "Configuration", "AMC"],
    image: "/assets/images/ups/ups_1.jpg",
    imageAlt: "UPS power backup system",
    icon: "bolt",
  },
  {
    id: "cat-networking",
    title: "Network Products",
    subtitle: "LAN Cabling & Networking",
    description:
      "LAN cabling and networking — structured cabling, network points, patch panels, switch setup, installation, testing, service and maintenance.",
    features: ["LAN Cabling", "Networking", "Patch Panels", "Installation", "Service"],
    image: "/assets/images/networking/networking_1.jpg",
    imageAlt: "Network switch and LAN products",
    icon: "network",
  },
  {
    id: "cat-serverrack",
    title: "Server rack Switches patch Pannel",
    subtitle: "Server Rack & Patch Panel Setup",
    description:
      "Network server rack and patch panel setup — rack installation, patch panels, cable management, configuration, testing, service and maintenance.",
    features: ["Server Rack", "Patch Panel", "Cable Management", "Configuration", "Service"],
    image: "/assets/images/serverrack/serverrack_1.jpg",
    imageAlt: "Server rack and patch panel setup",
    icon: "server",
  },
];

export const SECONDARY_SERVICES: { id: string; title: string }[] = [
  { id: "cat-firedetector", title: "Fire Detectors & Fire Alarm Systems" },
  { id: "cat-cctvcabling", title: "CCTV Cabling & Installation" },
  { id: "cat-telephone", title: "Telephone Cabling" },
  { id: "cat-firecabling", title: "Fire Alarm Detector Cabling" },
  { id: "cat-pacabling", title: "PA System Cabling" },
  { id: "cat-electrical", title: "Electrical Cabling" },
  { id: "cat-install", title: "System Installation/Configuration/Maintenance" },
  { id: "cat-amc", title: "AMC – Annual Maintenance Contracts" },
];

export const SERVICE_OPTIONS: string[] = [
  ...PRODUCTS.map((p) => p.subtitle),
  ...SECONDARY_SERVICES.map((s) => s.title),
  "Other",
];

export const BRANDS: { name: string; logo: string }[] = [
  { name: "CP PLUS CCTV", logo: "/assets/images/brands/cpplus.webp" },
  { name: "PRAMA CCTV", logo: "/assets/images/brands/prama.png" },
  { name: "SECURUS CCTV", logo: "/assets/images/brands/securus.webp" },
  { name: "ONE TOUCH", logo: "/assets/images/brands/onetouch.webp" },
  { name: "Panasonic", logo: "/assets/images/brands/panasonic.svg" },
  { name: "Crystal Epabx", logo: "/assets/images/brands/crystal-epabx.gif" },
  { name: "Syntel Epabx System", logo: "/assets/images/brands/syntel.png" },
];

export const TRUST_ITEMS: string[] = [
  "Sales",
  "Installation",
  "Configuration",
  "Service",
  "AMC",
  "Complete IT Solutions",
  "Security Solutions",
  "Communication Solutions",
  "IP CCTV Surveillance",
  "IP EPABX / Intercom",
  "Face Recognition Attendance",
  "Door Access Control",
  "AHUJA Public Address",
  "Ravel / Agni Fire Alarm",
  "UPS / Inverter",
  "Network Server Racks",
  "Patch Panels",
  "LAN Cabling",
];

export const INDUSTRIES: { title: string; description: string; icon: string }[] = [
  {
    title: "Offices",
    description: "Office IT, networking, security, communication, surveillance and access control.",
    icon: "camera",
  },
  {
    title: "Industries",
    description: "Industrial electrical, networking, fire safety, PA, surveillance and maintenance.",
    icon: "server",
  },
  {
    title: "Schools",
    description: "Campus security, attendance, PA, networking, CCTV, fire safety and cabling.",
    icon: "face",
  },
  {
    title: "Hospitals",
    description: "Healthcare IT, security, communication, networking, UPS, surveillance and AMC.",
    icon: "panel",
  },
  {
    title: "Commercial Buildings",
    description: "Building-wide IT, security, fire, access, PA, cabling and infrastructure.",
    icon: "network",
  },
  {
    title: "Residential Projects",
    description: "Residential security, networking, intercom, surveillance, electrical and services.",
    icon: "lock",
  },
];

export const NAV_LINKS: { href: string; label: string }[] = [
  { href: "#home", label: "Home" },
  { href: "#products", label: "Products & Services" },
  { href: "#industries", label: "Industries" },
  { href: "#brands", label: "Brands" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];
