import { BookOpen, Briefcase, Building2, Compass, Cpu, FileText, FolderGit2, GitBranch, GraduationCap, Layers, MessageSquare, ShieldCheck, Terminal, TrendingUp, Workflow, Wrench, } from 'lucide-react';

const ICON_MAP = {
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  Cpu,
  FileText,
  FolderGit2,
  GitBranch,
  GraduationCap,
  Layers,
  MessageSquare,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Workflow,
  Wrench,
};

export function IconByName({ name, className = 'w-5 h-5', }) {
  const Icon = ICON_MAP[name] || Layers;
  return <Icon className={className} aria-hidden="true"/>;
}
