import React from 'react';
import {
  Home,
  Building2,
  Store,
  Sparkles,
  Shirt,
  HardHat,
  Truck,
  Layers,
  Droplets,
  Wrench,
  Award,
  CalendarCheck,
  Sliders,
  ShieldCheck,
  Cpu,
  HeartHandshake,
  ShoppingBag,
  Building,
  Key,
  Warehouse,
  Stethoscope,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  Globe,
  Menu,
  X,
  Star,
  Check,
  Sparkle,
  FileText,
  Calculator,
  HelpCircle,
  Send,
  CheckCircle,
  ExternalLink,
  PhoneCall,
  ThumbsUp,
  Smile,
  Zap,
  Leaf
} from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const LucideIcon: React.FC<IconProps> = ({ name, className = "w-6 h-6", size }) => {
  const props = size ? { size, className } : { className };
  
  switch (name) {
    case 'Home': return <Home {...props} />;
    case 'Building2': return <Building2 {...props} />;
    case 'Store': return <Store {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'Shirt': return <Shirt {...props} />;
    case 'HardHat': return <HardHat {...props} />;
    case 'Truck': return <Truck {...props} />;
    case 'Layers': return <Layers {...props} />;
    case 'Droplets': return <Droplets {...props} />;
    case 'Wrench': return <Wrench {...props} />;
    case 'Award': return <Award {...props} />;
    case 'CalendarCheck': return <CalendarCheck {...props} />;
    case 'Sliders': return <Sliders {...props} />;
    case 'ShieldCheck': return <ShieldCheck {...props} />;
    case 'Cpu': return <Cpu {...props} />;
    case 'HeartHandshake': return <HeartHandshake {...props} />;
    case 'ShoppingBag': return <ShoppingBag {...props} />;
    case 'Building': return <Building {...props} />;
    case 'Key': return <Key {...props} />;
    case 'Warehouse': return <Warehouse {...props} />;
    case 'Stethoscope': return <Stethoscope {...props} />;
    case 'Phone': return <Phone {...props} />;
    case 'PhoneCall': return <PhoneCall {...props} />;
    case 'Mail': return <Mail {...props} />;
    case 'MapPin': return <MapPin {...props} />;
    case 'Clock': return <Clock {...props} />;
    case 'ChevronDown': return <ChevronDown {...props} />;
    case 'CheckCircle2': return <CheckCircle2 {...props} />;
    case 'CheckCircle': return <CheckCircle {...props} />;
    case 'ArrowRight': return <ArrowRight {...props} />;
    case 'Globe': return <Globe {...props} />;
    case 'Menu': return <Menu {...props} />;
    case 'X': return <X {...props} />;
    case 'Star': return <Star {...props} />;
    case 'Check': return <Check {...props} />;
    case 'Sparkle': return <Sparkle {...props} />;
    case 'FileText': return <FileText {...props} />;
    case 'Calculator': return <Calculator {...props} />;
    case 'HelpCircle': return <HelpCircle {...props} />;
    case 'Send': return <Send {...props} />;
    case 'ExternalLink': return <ExternalLink {...props} />;
    case 'ThumbsUp': return <ThumbsUp {...props} />;
    case 'Smile': return <Smile {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'Leaf': return <Leaf {...props} />;
    default: return <Sparkles {...props} />;
  }
};
