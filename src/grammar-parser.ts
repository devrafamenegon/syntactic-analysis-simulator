// ============================================
// PARSER DE GRAMÁTICA
// ============================================

import { Grammar, Production } from './types';
import { colorize } from './colors';
import { colors } from './colors';

export function parseGrammar(grammarText: string): Grammar | null {
  try {
    const lines = grammarText
      .trim()
      .split('\n')
      .filter(line => line.trim() && !line.startsWith('#'));
    
    const productions: Production[] = [];
    const nonTerminals = new Set<string>();
    const terminals = new Set<string>();
    let start = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const parts = line.split('->').map(p => p.trim());
      
      if (parts.length !== 2) {
        throw new Error(`Linha inválida: "${line}"`);
      }

      const left = parts[0];
      const rightOptions = parts[1].split('|').map(r => r.trim());

      if (i === 0) start = left;
      nonTerminals.add(left);

      for (const right of rightOptions) {
        const symbols = right.split(/\s+/);
        productions.push({ left, right: symbols });

        for (const sym of symbols) {
          if (sym === 'ε' || sym === 'epsilon') {
            // Epsilon - não adiciona aos terminais
          } else if (sym.length === 1 && sym === sym.toLowerCase()) {
            terminals.add(sym);
          } else if (sym.match(/^[a-z]+$/) && sym.length === 1) {
            terminals.add(sym);
          } else if (sym.match(/^[+*()\/\-]$/)) {
            terminals.add(sym);
          } else {
            nonTerminals.add(sym);
          }
        }
      }
    }

    return {
      nonTerminals,
      terminals,
      productions,
      start
    };
  } catch (error) {
    console.error(colorize(`Erro ao analisar gramática: ${error}`, colors.red));
    return null;
  }
}

