// ============================================
// INTERFACE DO USUÁRIO (CLI)
// ============================================

import * as readline from 'readline';
import { colorize, printHeader, printSubheader, printSuccess, printError, printInfo } from './colors';
import { colors } from './colors';
import { examples, Example } from './examples';
import { parseGrammar } from './grammar-parser';
import { BacktrackingParser } from './backtracking-parser';

export function printExamples(): void {
  printSubheader('Exemplos Disponíveis');
  examples.forEach((ex, idx) => {
    console.log(colorize(`\n[${idx + 1}] ${ex.name}`, colors.bright));
    console.log(colorize('    Gramática:', colors.dim));
    ex.grammar.split('\n').forEach(line => {
      console.log(colorize(`      ${line}`, colors.yellow));
    });
    console.log(colorize(`    Entrada: "${ex.input}"`, colors.dim));
  });
  console.log(colorize('\n[0] Sair', colors.bright));
}

export function showHelp(): void {
  printHeader('📚 AJUDA - Como usar o parser');
  
  console.log(colorize('\n1. FORMATO DA GRAMÁTICA:', colors.bright));
  console.log('   • Use "->" para separar lado esquerdo do direito');
  console.log('   • Use "|" para alternativas: S -> a b | a c');
  console.log('   • Use "ε" ou "epsilon" para produção vazia');
  console.log('   • Não-terminais: letras MAIÚSCULAS (S, E, T)');
  console.log('   • Terminais: letras minúsculas (a, b) ou operadores (+, *)');
  
  console.log(colorize('\n2. EXEMPLO DE GRAMÁTICA:', colors.bright));
  console.log(colorize('   S -> a S b', colors.yellow));
  console.log(colorize('   S -> a b', colors.yellow));
  
  console.log(colorize('\n3. EXEMPLO DE ENTRADA:', colors.bright));
  console.log(colorize('   aabb', colors.yellow));
  
  console.log(colorize('\n4. O QUE O PROGRAMA FAZ:', colors.bright));
  console.log('   • Tenta derivar a entrada a partir do símbolo inicial');
  console.log('   • Usa BACKTRACKING (força bruta) quando há múltiplas opções');
  console.log('   • Mostra TODOS os passos da análise');
  console.log('   • Indica quando faz backtracking');
  
  console.log(colorize('\n5. SÍMBOLOS NA SAÍDA:', colors.bright));
  console.log('   🔍 = Expandindo não-terminal');
  console.log('   → = Tentando produção');
  console.log('   ✓ = Match com terminal');
  console.log('   ✗ = Falha');
  console.log('   ⬅ = Backtracking');
  console.log('   ✅ = Sucesso');
  console.log('   ❌ = Rejeição');
}

export async function getInput(prompt: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise(resolve => {
    rl.question(prompt, answer => {
      rl.close();
      resolve(answer);
    });
  });
}

export async function customMode(): Promise<void> {
  printSubheader('Modo Personalizado');
  
  console.log(colorize('\nDigite a gramática (uma produção por linha, linha vazia para terminar):', colors.bright));
  console.log(colorize('Exemplo: S -> a S b', colors.dim));
  
  const grammarLines: string[] = [];
  let line: string;
  
  do {
    line = await getInput('> ');
    if (line.trim()) {
      grammarLines.push(line);
    }
  } while (line.trim());

  if (grammarLines.length === 0) {
    printError('Nenhuma gramática fornecida!');
    return;
  }

  const grammarText = grammarLines.join('\n');
  const input = await getInput(colorize('\nDigite a cadeia de entrada: ', colors.bright));

  runParser(grammarText, input);
}

export function runParser(grammarText: string, inputString: string): void {
  printHeader('🚀 EXECUTANDO PARSER');

  // Parse da gramática
  const grammar = parseGrammar(grammarText);
  if (!grammar) {
    printError('Falha ao analisar a gramática!');
    return;
  }

  printInfo(`Não-terminais: ${Array.from(grammar.nonTerminals).join(', ')}`);
  printInfo(`Terminais: ${Array.from(grammar.terminals).join(', ')}`);
  printInfo(`Símbolo inicial: ${grammar.start}`);
  printInfo(`Total de produções: ${grammar.productions.length}`);

  // Executa o parser
  const parser = new BacktrackingParser(grammar);
  const result = parser.parse(inputString);

  // Resultado final
  console.log('\n' + '='.repeat(60));
  if (result) {
    printSuccess('CADEIA ACEITA! Foi possível derivar a entrada.');
  } else {
    printError('CADEIA REJEITADA! Não foi possível derivar a entrada.');
  }
  console.log('='.repeat(60));

  parser.printSummary();
}

// ============================================
// MENU PRINCIPAL
// ============================================

export async function main(): Promise<void> {
  console.clear();
  printHeader('🔄 ANÁLISE SINTÁTICA DESCENDENTE COM BACKTRACKING');
  console.log(colorize('Simulador de Parser por Força Bruta (Tentativa e Erro)', colors.dim));
  console.log(colorize('Implementação baseada nos conceitos do slide de Compiladores\n', colors.dim));

  while (true) {
    printExamples();
    console.log(colorize('\n[5] Modo personalizado', colors.bright));
    console.log(colorize('[6] Ajuda', colors.bright));
    
    const choice = await getInput(colorize('\nEscolha uma opção: ', colors.bright + colors.cyan));

    if (choice === '0') {
      console.log(colorize('\n👋 Até logo!\n', colors.green));
      process.exit(0);
    } else if (choice === '6') {
      showHelp();
      await getInput(colorize('\nPressione ENTER para continuar...', colors.dim));
      console.clear();
    } else if (choice === '5') {
      await customMode();
      await getInput(colorize('\nPressione ENTER para continuar...', colors.dim));
      console.clear();
    } else {
      const idx = parseInt(choice) - 1;
      if (idx >= 0 && idx < examples.length) {
        const example = examples[idx];
        console.clear();
        printHeader(example.name);
        runParser(example.grammar, example.input);
        await getInput(colorize('\nPressione ENTER para continuar...', colors.dim));
        console.clear();
      } else {
        printError('Opção inválida!');
        await getInput(colorize('Pressione ENTER para continuar...', colors.dim));
        console.clear();
      }
    }
  }
}

