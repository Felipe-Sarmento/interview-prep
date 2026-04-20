# Birthday Cake Candles

**URL:** https://www.hackerrank.com/challenges/birthday-cake-candles/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `array`, `hash-table`

## Problema

Dado um array representando as alturas das velas de um bolo, determinar quantas velas são as mais altas (ou seja, quantas vezes o valor máximo aparece).

## Intuicao

Preciso saber qual é o maior elemento e também sua frequência. Itero sobre todos os items, salvando a frequência de cada um no Map ao passo que identifico o maior. Depois é só retornar a frequência do maior.

## Complexidade

- **Tempo:** O(n)
- **Espaco:** O(n) — no pior caso todos os elementos são distintos e o Map armazena n entradas
