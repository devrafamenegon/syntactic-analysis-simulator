// ============================================
// CORES E FUNÇÕES DE UTILIDADE
// ============================================

export const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
  bgYellow: '\x1b[43m',
  bgBlue: '\x1b[44m',
};

export function colorize(text: string, color: string): string {
  return `${color}${text}${colors.reset}`;
}

export function printHeader(text: string): void {
  console.log('\n' + '='.repeat(60));
  console.log(colorize(text, colors.bright + colors.cyan));
  console.log('='.repeat(60));
}

export function printSubheader(text: string): void {
  console.log('\n' + colorize(text, colors.bright + colors.yellow));
  console.log('-'.repeat(60));
}

export function printSuccess(text: string): void {
  console.log(colorize(`\n✅ ${text}`, colors.green + colors.bright));
}

export function printError(text: string): void {
  console.log(colorize(`\n❌ ${text}`, colors.red + colors.bright));
}

export function printInfo(text: string): void {
  console.log(colorize(`ℹ️  ${text}`, colors.blue));
}

