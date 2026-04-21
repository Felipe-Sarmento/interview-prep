# CamelCase

**URL:** https://www.hackerrank.com/challenges/camelcase/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`

## Problema

Dado um string em camelCase, determinar o numero de palavras contidas nela. Cada palavra comeca com uma letra maiuscula, exceto a primeira.

## Intuicao

Para identificar se um char e uppercase, comparar com `char.toUpperCase()` — se for igual, e maiusculo. Cada maiuscula incrementa o contador de palavras. No final, somar +1 para cobrir a primeira palavra (que comeca com minuscula). Se nao houver nenhuma maiuscula, o +1 final garante que retorna 1 (uma unica palavra).

## Complexidade

- **Tempo:** O(n)
- **Espaco:** O(1)
