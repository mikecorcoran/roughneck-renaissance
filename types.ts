export interface NavItem {
  id: string;
  label: string;
  href: string;
  description: string;
}

export type PageView = 'home' | 'methodology' | 'contact';

export const NAV_ITEMS: NavItem[] = [
  { 
    id: 'home', 
    label: 'Newtonian Zen', 
    href: '#home',
    description: 'The Calm in the Chaos'
  },
  { 
    id: 'methodology', 
    label: 'Ghost Hunting', 
    href: '#methodology',
    description: 'Methodology & Data'
  },
  { 
    id: 'contact', 
    label: 'Stop Guessing', 
    href: '#contact',
    description: 'Deploy the Team'
  }
];