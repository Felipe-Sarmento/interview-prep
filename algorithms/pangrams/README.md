# Pangrams

**URL:** https://www.hackerrank.com/challenges/pangrams/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`, `hash-table`

## Problema

Dada uma frase, determinar se ela e um pangrama — ou seja, se contem todas as 26 letras do alfabeto ingles, ignorando maiusculas e minusculas.

## Intuicao

Remover espacos, converter tudo para lowercase e colocar os caracteres em um Set. Se o tamanho do Set for 26, temos todas as letras do alfabeto — e um pangrama.

## Complexidade

- **Tempo:** O(n)
- **Espaco:** O(1) — o Set tem no maximo 26 elementos
