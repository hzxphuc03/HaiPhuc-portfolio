import { Briefcase, Disc3, Home, Layers, Mail } from 'lucide-react';

export const navItems = [
  { to: '/', key: 'home' as const, icon: Home, end: true },
  { to: '/projects', key: 'projects' as const, icon: Disc3, end: false },
  { to: '/skills', key: 'skills' as const, icon: Layers, end: true },
  { to: '/experience', key: 'experience' as const, icon: Briefcase, end: true },
  { to: '/contact', key: 'contact' as const, icon: Mail, end: true },
];
