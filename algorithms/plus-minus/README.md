# Plus Minus

**URL:** https://www.hackerrank.com/challenges/plus-minus/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `array`, `math`

## Problema

Dado um array de inteiros, calcular a fração de elementos que são positivos, negativos e zeros. Imprimir cada valor em uma linha separada com 6 casas decimais.

## Intuicao

Como o problema pede frequência relativa, basta fazer uma única passada pelo array contando positivos, negativos e zeros. Depois, dividir cada contador pelo tamanho total do array. Usei `toFixed(6)` para formatar a saída com 6 casas decimais.

## Complexidade

- **Tempo:** O(n)
- **Espaco:** O(1)
