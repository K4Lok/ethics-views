export enum EthicalCategory {
  OUTCOME = "Outcome-Based Ethics",
  RULE = "Rule-Based Ethics",
  CHARACTER = "Character-Based Ethics",
  SOCIETY = "Society-Based Ethics",
}

export type DilemmaOption = {
  id: string;
  text: string;
  category: EthicalCategory;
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
  name: EthicalCategory;
  score: number;
  description: string;
  color: string;
};

export type DilemmaProgress = {
  id: string;
  isComplete: boolean;
  isActive: boolean;
}; 