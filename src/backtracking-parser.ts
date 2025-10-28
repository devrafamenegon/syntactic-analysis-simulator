// ============================================
// ALGORITMO DE BACKTRACKING
// ============================================

import { Grammar, Production, Step } from './types';
import { colorize } from './colors';
import { colors, printSubheader } from './colors';

export class BacktrackingParser {
  private steps: Step[] = [];
  private stepCounter = 0;

  constructor(private grammar: Grammar) {}

  parse(inputString: string): boolean {
    this.steps = [];
    this.stepCounter = 0;
    
    printSubheader('Iniciando Análise Sintática Descendente com Backtracking');
    console.log(colorize(`Entrada: "${inputString}"`, colors.bright));
    console.log(colorize(`Símbolo Inicial: ${this.grammar.start}\n`, colors.bright));

    const result = this.parseRecursive(
      [this.grammar.start],
      inputString,
      0
    );

    return result;
  }

  private parseRecursive(
    current: string[],
    input: string,
    depth: number
  ): boolean {
    const indent = '  '.repeat(depth);

    // CASO BASE 1: Derivação completa e entrada consumida
    if (current.length === 0) {
      if (input.length === 0) {
        this.addStep(
          current,
          input,
          `${indent}${colorize('✅ SUCESSO!', colors.green + colors.bright)} Cadeia reconhecida`,
          depth
        );
        return true;
      } else {
        this.addStep(
          current,
          input,
          `${indent}${colorize('❌ Falhou:', colors.red)} ainda há entrada não consumida: "${input}"`,
          depth
        );
        return false;
      }
    }

    const symbol = current[0];
    const remaining = current.slice(1);

    // Se é TERMINAL
    if (this.grammar.terminals.has(symbol)) {
      if (input[0] === symbol) {
        this.addStep(
          current,
          input,
          `${indent}${colorize('✓ Match:', colors.green)} '${symbol}' consumido`,
          depth
        );
        return this.parseRecursive(remaining, input.slice(1), depth);
      } else {
        this.addStep(
          current,
          input,
          `${indent}${colorize('✗ Falhou:', colors.red)} esperava '${symbol}', encontrou '${input[0] || 'fim da entrada'}'`,
          depth
        );
        return false;
      }
    }

    // Se é NÃO-TERMINAL, busca produções
    const productions = this.grammar.productions.filter(p => p.left === symbol);

    if (productions.length === 0) {
      this.addStep(
        current,
        input,
        `${indent}${colorize('❌ Erro:', colors.red)} nenhuma produção encontrada para '${symbol}'`,
        depth
      );
      return false;
    }

    this.addStep(
      current,
      input,
      `${indent}${colorize('🔍 Expandindo:', colors.cyan)} '${symbol}' (${productions.length} opção${productions.length > 1 ? 'ões' : ''})`,
      depth
    );

    // Tenta cada produção (BACKTRACKING)
    for (let i = 0; i < productions.length; i++) {
      const prod = productions[i];
      const prodStr = `${prod.left} → ${prod.right.join(' ')}`;

      this.addStep(
        current,
        input,
        `${indent}${colorize('→ Tentando:', colors.yellow)} ${prodStr} (opção ${i + 1}/${productions.length})`,
        depth + 1
      );

      // Monta nova pilha de símbolos
      const newCurrent = prod.right[0] === 'ε' || prod.right[0] === 'epsilon'
        ? remaining
        : [...prod.right, ...remaining];

      // Recursão
      if (this.parseRecursive(newCurrent, input, depth + 1)) {
        return true; // ✅ SUCESSO - para aqui
      }

      // Se chegou aqui, essa produção FALHOU
      if (i < productions.length - 1) {
        this.addStep(
          current,
          input,
          `${indent}${colorize('⬅ BACKTRACKING:', colors.magenta + colors.bright)} voltando para tentar próxima produção`,
          depth + 1
        );
      }
    }

    // Todas as produções falharam
    this.addStep(
      current,
      input,
      `${indent}${colorize('❌ Falhou:', colors.red)} todas as produções de '${symbol}' falharam`,
      depth
    );

    return false;
  }

  private addStep(current: string[], input: string, action: string, depth: number): void {
    this.stepCounter++;
    const step: Step = {
      stepNumber: this.stepCounter,
      current: current.length > 0 ? current.join(' ') : '(vazio)',
      input: input || '(vazio)',
      action,
      depth
    };
    this.steps.push(step);
    console.log(action);
  }

  printSummary(): void {
    printSubheader('Resumo da Análise');
    console.log(colorize(`Total de passos: ${this.steps.length}`, colors.bright));
    console.log(colorize(`Profundidade máxima: ${Math.max(...this.steps.map(s => s.depth))}`, colors.bright));
  }

  getSteps(): Step[] {
    return this.steps;
  }
}

