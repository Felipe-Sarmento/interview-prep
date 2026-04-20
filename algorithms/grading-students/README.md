# Grading Students

**URL:** https://www.hackerrank.com/challenges/grading/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `math`

## Problema

Dado um array de notas de alunos, arredondar cada nota segundo as regras:
- Se a nota for menor que 38, nao arredondar (reprovado)
- Se a diferenca entre a nota e o proximo multiplo de 5 for menor que 3, arredondar para esse multiplo

## Intuicao

Para cada nota >= 38, calcular o proximo multiplo de 5 usando `grade + (5 - grade % 5)`. Se a diferenca entre esse multiplo e a nota original for menor que 3, arredondar. Caso contrario, manter a nota original.

O truque esta em perceber que `grade % 5` da o resto da divisao, e `5 - resto` da quantos pontos faltam para o proximo multiplo. Se faltam menos de 3, arredonda.

## Complexidade

- **Tempo:** O(n) — uma passada pelo array
- **Espaco:** O(n) — array de resultado
