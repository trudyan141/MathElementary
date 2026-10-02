import {
  FileText,
  Files,
  Mail,
  Users,
  TreePine,
  Plus,
  Gamepad2,
  AlertTriangle,
  Check,
  X,
  Lock,
  Shield,
  Sparkles,
  Settings,
  Clock,
  Star,
  Award,
  Home,
  Search,
  Leaf,
  type LucideIcon,
} from "lucide-react";
const icons: Record<string, LucideIcon> = {
  file: FileText,
  files: Files,
  mail: Mail,
  users: Users,
  tree: TreePine,
  plus: Plus,
  game: Gamepad2,
  warning: AlertTriangle,
  check: Check,
  close: X,
  lock: Lock,
  shield: Shield,
  sparkles: Sparkles,
  settings: Settings,
  clock: Clock,
  star: Star,
  award: Award,
  home: Home,
  search: Search,
  leaf: Leaf,
};
export function AdminIcon({
  name,
  size = 18,
}: {
  name: string;
  size?: number;
}) {
  const Icon = icons[name] || FileText;
  return <Icon size={size} aria-hidden className="inline-block" />;
}
