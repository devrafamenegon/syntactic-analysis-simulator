// ============================================
// TIPOS E INTERFACES
// ============================================

export interface Production {
  left: string;
  right: string[];
}

export interface Grammar {
  nonTerminals: Set<string>;
  terminals: Set<string>;
  productions: Production[];
  start: string;
}

export interface Step {
  stepNumber: number;
  current: string;
  input: string;
  action: string;
  depth: number;
}

