# HackerRank in a String

**URL:** https://www.hackerrank.com/challenges/hackerrank-in-a-string/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`, `two-pointers`

## Problema

Dada uma string, determinar se ela contem a palavra "hackerrank" como subsequencia — ou seja, os caracteres aparecem na ordem correta, mas nao necessariamente consecutivos.

## Intuicao

Criar um array com cada caractere de "hackerrank" (para ter acesso por index) e iterar sobre a string. Cada vez que o caractere atual da string bate com o caractere esperado no array, avancamos o ponteiro do array.

Se ao final o ponteiro chegou ao tamanho do array, todos os caracteres foram encontrados na ordem correta — retorna YES. Do contrario, NO.

## Complexidade

- **Tempo:** O(n)
- **Espaco:** O(1)
