export type DilemmaOption = {
  id: string;
  text: string;
  category: string;
  explanation: string;
};

export type Dilemma = {
  id: string;
  scenario: string;
  options: DilemmaOption[];
  tags: string[];
};

export type CategoryScore = {
  id: string;
  name: string;
  score: number;
  description: string;
  color: string;
};

export type DilemmaProgress = {
  id: string;
  isComplete: boolean;
  isActive: boolean;
}; 