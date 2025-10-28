# 📚 Exemplos de Gramáticas

Este documento contém exemplos detalhados de gramáticas que você pode usar no simulador.

## 1. Linguagem a^n b^n

**Descrição:** Reconhece cadeias com o mesmo número de 'a's seguidos pelo mesmo número de 'b's.

**Gramática:**
```
S -> a S b
S -> a b
```

**Exemplos de entrada:**
- ✅ Aceita: `ab`, `aabb`, `aaabbb`
- ❌ Rejeita: `aab`, `abb`, `abab`, `ba`

---

## 2. Expressões Aritméticas Simples

**Descrição:** Reconhece expressões aritméticas simples com adição.

**Gramática:**
```
E -> E + T
E -> T
T -> a
T -> b
```

**Exemplos de entrada:**
- ✅ Aceita: `a`, `b`, `a+b`, `a+a`, `b+a+b`
- ❌ Rejeita: `+a`, `a+`, `ab`, `a++b`

**⚠️ Atenção:** Esta gramática tem recursão à esquerda e pode causar loop infinito! Use com cuidado.

---

## 3. Parênteses Balanceados

**Descrição:** Reconhece parênteses corretamente aninhados.

**Gramática:**
```
S -> ( S )
S -> ε
```

**Exemplos de entrada:**
- ✅ Aceita: `()`, `(())`, `((()))`, `` (vazio)
- ❌ Rejeita: `(`, `)`, `)(`, `(()`

---

## 4. Mesmo Número de a's e b's (qualquer ordem)

**Descrição:** Reconhece cadeias com igual número de 'a's e 'b's em qualquer posição.

**Gramática:**
```
S -> a S b S
S -> b S a S
S -> ε
```

**Exemplos de entrada:**
- ✅ Aceita: `ab`, `ba`, `abab`, `baab`, `aabb`
- ❌ Rejeita: `a`, `b`, `aaa`, `abb`

---

## 5. Palíndromos (a e b)

**Descrição:** Reconhece palíndromos sobre o alfabeto {a, b}.

**Gramática:**
```
S -> a S a
S -> b S b
S -> a
S -> b
S -> ε
```

**Exemplos de entrada:**
- ✅ Aceita: `aba`, `bab`, `ababa`, `a`, `b`, `` (vazio)
- ❌ Rejeita: `ab`, `aab`, `abbb`

---

## 6. Números Binários

**Descrição:** Reconhece números binários válidos (sem zeros à esquerda, exceto "0").

**Gramática:**
```
B -> 0
B -> 1 D
D -> 0 D
D -> 1 D
D -> ε
```

**Exemplos de entrada:**
- ✅ Aceita: `0`, `1`, `10`, `11`, `101`, `1111`
- ❌ Rejeita: `01`, `001`, `00`

---

## 7. Palavras com mais a's que b's

**Descrição:** Reconhece cadeias onde o número de 'a's é estritamente maior que 'b's.

**Gramática:**
```
S -> a S
S -> S a
S -> a S b S
S -> a
```

**Exemplos de entrada:**
- ✅ Aceita: `a`, `aa`, `aab`, `aba`, `aaa`
- ❌ Rejeita: `b`, `ab`, `abb`, `abbb`

---

## 8. Listas de Números

**Descrição:** Reconhece listas de números separados por vírgula.

**Gramática:**
```
L -> n
L -> n , L
```

**Exemplos de entrada:**
- ✅ Aceita: `n`, `n,n`, `n,n,n`
- ❌ Rejeita: `,n`, `n,`, `n,,n`

---

## 9. Expressões Booleanas Simples

**Descrição:** Reconhece expressões booleanas com AND e OR.

**Gramática:**
```
E -> T
E -> E | T
T -> F
T -> T & F
F -> v
F -> ( E )
```

**Exemplos de entrada:**
- ✅ Aceita: `v`, `v&v`, `v|v`, `(v)`, `v&v|v`
- ❌ Rejeita: `&v`, `v&`, `((v)`

---

## 10. Identificadores Simples

**Descrição:** Identificadores que começam com letra seguida de letras ou dígitos.

**Gramática:**
```
I -> l R
R -> l R
R -> d R
R -> ε
```

Onde:
- `l` = letra (a-z)
- `d` = dígito (0-9)

**Exemplos de entrada:**
- ✅ Aceita: `a`, `ab`, `a1`, `abc123`
- ❌ Rejeita: `1a`, `123`, `_ab`

---

## 💡 Dicas para Criar Suas Próprias Gramáticas

1. **Comece simples:** teste com produções básicas primeiro
2. **Evite recursão à esquerda:** isso causa loop infinito no backtracking
3. **Use recursão à direita:** funciona melhor com análise descendente
4. **Teste com entradas pequenas:** facilita o debug
5. **Observe os passos:** o simulador mostra todo o processo

## ⚠️ Problemas Comuns

### Recursão à Esquerda
```
E -> E + T  ← ❌ EVITE! Causa loop infinito
```

**Solução:** Transforme em recursão à direita:
```
E -> T E'
E' -> + T E'
E' -> ε
```

### Ambiguidade
Algumas gramáticas têm múltiplas derivações para a mesma cadeia. O backtracking encontrará apenas uma delas.

### Fatoração à Esquerda
```
S -> a b
S -> a c
```

Pode ser melhorado para:
```
S -> a S'
S' -> b
S' -> c
```

---

## 🎓 Recursos Adicionais

Para aprender mais sobre gramáticas formais:
- Teoria de Compiladores (Aho, Sethi, Ullman)
- Linguagens Formais e Autômatos (Hopcroft, Motwani, Ullman)
- Parsing Techniques (Grune, Jacobs)

---

**Divirta-se explorando diferentes gramáticas!** 🚀

