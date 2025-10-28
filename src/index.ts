// ============================================
// PONTO DE ENTRADA PRINCIPAL
// ============================================

import { main } from './cli';
import { colorize } from './colors';
import { colors } from './colors';

main().catch(error => {
  console.error(colorize(`\nErro fatal: ${error}`, colors.red));
  process.exit(1);
});

