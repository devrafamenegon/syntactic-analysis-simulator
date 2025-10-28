// ============================================
// EXEMPLOS PRÉ-DEFINIDOS
// ============================================

export interface Example {
  name: string;
  grammar: string;
  input: string;
}

export const examples: Example[] = [
  {
    name: 'Exemplo 1: a^n b^n (do slide)',
    grammar: 'S -> a S b\nS -> a b',
    input: 'aabb'
  },
  {
    name: 'Exemplo 2: Expressões Aritméticas',
    grammar: 'E -> E + T\nE -> T\nT -> a\nT -> b',
    input: 'a+b'
  },
  {
    name: 'Exemplo 3: Parênteses Balanceados',
    grammar: 'S -> ( S )\nS -> ε',
    input: '(())'
  },
  {
    name: 'Exemplo 4: Palavras com mesmo número de a e b',
    grammar: 'S -> a S b S\nS -> b S a S\nS -> ε',
    input: 'abab'
  }
];

