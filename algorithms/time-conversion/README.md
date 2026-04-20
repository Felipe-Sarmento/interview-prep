# Time Conversion

**URL:** https://www.hackerrank.com/challenges/time-conversion/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`

## Problema

Dada uma hora no formato 12h (ex: `07:05:45PM`), converter para o formato 24h.

## Intuicao

Operações de parse. Se for PM, adicionar 12 à hora — a menos que a soma resulte em 24 (ou seja, 12PM já é 12 no formato 24h). Da mesma forma, se for AM e a hora for 12, converter para 00.

## Complexidade

- **Tempo:** O(1)
- **Espaco:** O(1)
