export type ActiveSection = 
  | 'home' 
  | 'government' 
  | 'rights' 
  | 'immigration' 
  | 'economy' 
  | 'consumerism' 
  | 'justice';

export interface ColonyMetric {
  label: string;
  value: string;
  change: string;
  description: string;
}

export interface ColonyValue {
  title: string;
  description: string;
  icon: string; // lucide icon name
}

export interface MapDistrict {
  id: ActiveSection;
  name: string;
  coordinates: { x: number; y: number }; // Percentage coordinate for SVG/interactive map
  shortDesc: string;
  icon: string;
  themeColor: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface LawStep {
  step: string;
  title: string;
  description: string;
}

export interface GovBranch {
  name: string;
  role: string;
  makeup: string;
  power: string;
  checks: string;
}

export interface ColonyRight {
  number: number;
  title: string;
  description: string;
  purpose: string;
  advantages: string[];
  limitations: string[];
  realWorldComparison: string;
}

export interface ImmigrationClass {
  name: string;
  percentage: number;
  roles: string;
  criteria: string;
  whyImportant: string;
}

export interface AdCampaign {
  id: string;
  type: 'Product' | 'Service';
  title: string;
  visual: string;
  productName: string;
  technique: string;
  strategy: string;
  marketingTheory: string;
}
