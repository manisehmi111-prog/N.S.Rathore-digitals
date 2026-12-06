import type { FC } from 'react';
import {
  Award,
  BarChart3,
  Briefcase,
  CalendarCheck,
  Cpu,
  Eye,
  Globe,
  Headphones,
  Layers,
  Lightbulb,
  Magnet,
  Megaphone,
  MessageSquare,
  Palette,
  Search,
  Share2,
  ShieldCheck,
  Sliders,
  Sparkles,
  Target,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '../data/agencyData';

const ICON_MAP: Record<IconName, LucideIcon> = {
  target: Target,
  eye: Eye,
  'shield-check': ShieldCheck,
  'share-2': Share2,
  globe: Globe,
  search: Search,
  megaphone: Megaphone,
  award: Award,
  'calendar-check': CalendarCheck,
  cpu: Cpu,
  magnet: Magnet,
  layers: Layers,
  palette: Palette,
  sliders: Sliders,
  sparkles: Sparkles,
  lightbulb: Lightbulb,
  'bar-chart-3': BarChart3,
  'message-square': MessageSquare,
  headphones: Headphones,
  briefcase: Briefcase,
  'trending-up': TrendingUp,
};

interface DynamicIconProps {
  name: IconName;
  className?: string;
}

export const DynamicIcon: FC<DynamicIconProps> = ({ name, className = 'w-6 h-6' }) => {
  const IconComponent = ICON_MAP[name];
  return <IconComponent className={className} aria-hidden="true" strokeWidth={1.75} />;
};
