
export interface Benefit {
  title: string;
  description: string;
  icon: string;
  details: string;
  citation?: string;
}

export interface ComparisonData {
  name: string;
  value: number;
  color: string;
}

export interface IsomerData {
  source: string;
  structure: string;
  absorption: string;
  bioactivity: string;
  recommendation: string;
  tag: '推荐' | '一般' | '不建议';
}

export interface ProductIteration {
  generation: string;
  name: string;
  description: string;
  absorptionRate: string;
  techPoint: string;
  status: '初级' | '进阶' | '巅峰';
  icon: string;
  imageUrl: string; // 新增图片字段
}

export interface ProcessMethod {
  title: string;
  description: string;
  features: string[];
  isPremium: boolean;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface DosageForm {
  name: string;
  rating: number;
  absorption: string;
  stability: string;
  pros: string;
  cons: string;
}
