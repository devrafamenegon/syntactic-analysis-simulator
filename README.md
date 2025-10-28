# 🔄 Simulador de Análise Sintática Descendente com Backtracking

Um simulador interativo de parser sintático descendente que utiliza backtracking (força bruta) para análise de gramáticas livres de contexto.

## 📋 Descrição

Este projeto implementa um parser sintático descendente com backtracking, demonstrando visualmente todos os passos da análise, incluindo tentativas, falhas e retornos (backtracking). É uma ferramenta educacional para entender como funcionam os parsers por força bruta.

## ✨ Características

- ✅ Parser descendente com backtracking completo
- 🎨 Interface CLI colorida e interativa
- 📊 Visualização detalhada de todos os passos
- 🔍 Mostra tentativas, falhas e backtracking
- 📚 Exemplos pré-definidos incluídos
- 🛠️ Modo personalizado para suas próprias gramáticas
- 📖 Sistema de ajuda integrado

## 🚀 Instalação

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm (geralmente vem com Node.js)

### Passos

1. Clone ou baixe este repositório
2. Instale as dependências:

```bash
npm install
```

## 🎮 Como Usar

### Modo de Desenvolvimento (recomendado)

Execute diretamente com ts-node:

```bash
npm run dev
```

### Modo de Produção

Compile e execute:

```bash
npm run build
npm start
```

### Modo Watch (desenvolvimento)

Para compilar automaticamente ao fazer alterações:

```bash
npm run watch
```

## 📖 Formato da Gramática

### Regras

- Use `->` para separar lado esquerdo do direito
- Use `|` para alternativas na mesma linha: `S -> a b | a c`
- Use `ε` ou `epsilon` para produção vazia
- **Não-terminais**: letras MAIÚSCULAS (S, E, T, etc.)
- **Terminais**: letras minúsculas (a, b, c) ou operadores (+, -, *, /)

### Exemplos

#### Gramática simples (a^n b^n)
```
S -> a S b
S -> a b
```
**Entrada:** `aabb`

#### Expressões aritméticas
```
E -> E + T
E -> T
T -> a
T -> b
```
**Entrada:** `a+b`

#### Parênteses balanceados
```
S -> ( S )
S -> ε
```
**Entrada:** `(())`

## 🎯 Exemplos Incluídos

O programa inclui 4 exemplos pré-definidos:

1. **a^n b^n** - Linguagem clássica de mesmo número de a's e b's
2. **Expressões Aritméticas** - Parser simples de expressões
3. **Parênteses Balanceados** - Reconhece parênteses bem formados
4. **Palavras com a e b** - Linguagem com mesmo número de a's e b's em qualquer ordem

## 🔧 Estrutura do Projeto

```
syntactic-analysis-simulator/
├── index.ts           # Código fonte principal
├── package.json       # Dependências e scripts
├── tsconfig.json      # Configuração TypeScript
├── README.md          # Este arquivo
└── dist/              # Código compilado (gerado após build)
```

## 📚 Símbolos na Saída

Durante a execução, você verá os seguintes símbolos:

- 🔍 = Expandindo não-terminal
- → = Tentando produção
- ✓ = Match com terminal (sucesso)
- ✗ = Falha no match
- ⬅ = **Backtracking** (voltando para tentar outra opção)
- ✅ = Cadeia aceita com sucesso
- ❌ = Cadeia rejeitada

## 🎓 Conceitos Abordados

Este projeto demonstra:

- **Análise Sintática Descendente**: parser top-down
- **Backtracking**: tentativa e erro com retrocesso
- **Gramáticas Livres de Contexto**: reconhecimento de linguagens formais
- **Pilha de derivação**: como o parser mantém estado
- **Árvore de derivação implícita**: através dos passos mostrados

## 🐛 Limitações

- **Não detecta recursão à esquerda**: gramáticas com recursão à esquerda causarão loop infinito
- **Performance**: backtracking pode ser lento para gramáticas complexas ou entradas longas
- **Ambiguidade**: tenta todas as derivações até encontrar uma que funcione

## 💡 Dicas de Uso

1. Comece com os exemplos incluídos para entender o funcionamento
2. Use a ajuda (`opção 6`) para revisar o formato da gramática
3. Teste com entradas pequenas primeiro
4. Observe os níveis de indentação - eles mostram a profundidade da recursão
5. Procure pelos símbolos ⬅ para identificar quando ocorre backtracking

## 🤝 Contribuindo

Sinta-se à vontade para:
- Reportar bugs
- Sugerir novos exemplos
- Melhorar a documentação
- Adicionar novos recursos

## 📄 Licença

MIT License - sinta-se livre para usar este projeto para aprendizado e ensino.

## 👨‍🎓 Contexto Educacional

Este projeto foi desenvolvido como material de apoio para o estudo de:
- Teoria de Compiladores
- Linguagens Formais e Autômatos
- Análise Sintática
- Algoritmos de Backtracking

---

**Desenvolvido para fins educacionais** 📚✨

