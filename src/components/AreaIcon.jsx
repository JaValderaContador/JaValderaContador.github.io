import { Code2, Cpu, Layers, Lightbulb, ShieldCheck } from 'lucide-react';

const ICONS = {
  Layers,
  Code2,
  ShieldCheck,
  Cpu,
  Lightbulb,
};

export function AreaIcon({ name, className = 'w-4 h-4' }) {
  const Icon = ICONS[name] || Layers;
  return <Icon className={className} aria-hidden="true" />;
}
