export interface RoastResult {
  id: string;
  url: string;
  email: string;
  status: 'pending' | 'completed' | 'failed';
  critiques: RoastCritique[];
  score: number;
  screenshotPath?: string;
  createdAt: string;
  completedAt?: string;
}

export interface RoastCritique {
  category: string;
  severity: 'critical' | 'moderate' | 'suggestion';
  title: string;
  description: string;
  fix: string;
}
