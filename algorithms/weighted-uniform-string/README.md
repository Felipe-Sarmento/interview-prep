# Weighted Uniform Strings

**URL:** https://www.hackerrank.com/challenges/weighted-uniform-string/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`, `hash-table`

## Problema

Cada letra tem um peso (a=1, b=2, ..., z=26). Uma substring uniforme e composta por um unico caractere repetido. Dada uma string e uma lista de queries, determinar para cada query se existe alguma substring uniforme contígua cujo peso seja igual ao valor da query.

## Intuicao

Coletar todos os pesos possiveis de substrings uniformes em um Set. Iterar pela string mantendo o caractere anterior e um acumulador de peso. Se o caractere atual for igual ao anterior, somamos o valor ao acumulador (representando a substring uniforme crescendo). Se for diferente, resetamos o acumulador para o valor do novo caractere. A cada passo adicionamos o peso atual ao Set.

Depois, para cada query basta checar se o valor existe no Set — lookup O(1).

## Complexidade

- **Tempo:** O(n + q) — n para construir o Set, q para responder as queries
- **Espaco:** O(n) — tamanho maximo do Set
