# Diagonal Difference

**URL:** https://www.hackerrank.com/challenges/diagonal-difference/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `array`, `math`

## Problema

Dada uma matriz quadrada n×n, calcular a diferenca absoluta entre as somas das duas diagonais (principal e secundaria).

## Intuicao

Iterar sobre o length do array uma unica vez, usando o indice `i` para acessar ambas as diagonais simultaneamente:
- Diagonal principal: `arr[i][i]`
- Diagonal secundaria: `arr[i][size - i - 1]`

A parte que exige atencao e garantir que os ponteiros (indices) estejam corretos para nao acessar posicoes invalidas (NaN). No final, retornar o valor absoluto da diferenca entre as duas somas.

## Complexidade

- **Tempo:** O(n)
- **Espaco:** O(1)
