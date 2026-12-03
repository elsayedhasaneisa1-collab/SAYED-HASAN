import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  Box,
  Boxes,
  Braces,
  Check,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Code2,
  Component,
  Cpu,
  Database,
  ExternalLink,
  Gauge,
  GitBranch,
  Globe2,
  Layers3,
  Lightbulb,
  Link2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  MousePointer2,
  PenTool,
  Phone,
  Play,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  Wand2,
  Wind,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';

/* Icon names are stored as strings in portfolio.config.ts.
   This registry only maps names -> components; it contains no portfolio data. */
const registry: Record<string, LucideIcon> = {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  Box,
  Boxes,
  Braces,
  Check,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Code2,
  Component,
  Cpu,
  Database,
  ExternalLink,
  Gauge,
  GitBranch,
  Globe2,
  Layers3,
  Lightbulb,
  Link2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  MousePointer2,
  PenTool,
  Phone,
  Play,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  Wand2,
  Wind,
  Workflow,
  X,
  Zap,
};

export interface IconProps {
  name?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function Icon({ name, size = 20, strokeWidth = 1.6, className }: IconProps) {
  const Component = (name && registry[name]) || CircleDot;
  return <Component size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

export function hasIcon(name: string): boolean {
  return Boolean(registry[name]);
}
