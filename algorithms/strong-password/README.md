# Strong Password

**URL:** https://www.hackerrank.com/challenges/strong-password/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`

## Problema

Dada uma senha, determinar o numero minimo de caracteres a adicionar para torna-la forte. Uma senha forte tem pelo menos 6 caracteres e contem pelo menos um digito, uma letra maiuscula, uma letra minuscula e um caractere especial.

## Intuicao

Primeiro validar as ocorrencias de cada tipo de caractere usando `includes` (mais simples que regex). Contar quantos tipos faltam. Depois tratar o caso de length < 6 com `6 - n`. O insight principal: usar `Math.max(faltantes, 6 - n)` pois ao adicionar caracteres para cumprir constraints de tipo, tambem aumentamos o tamanho — entao o maximo entre ambos da o numero minimo real.

## Complexidade

- **Tempo:** O(n)
- **Espaco:** O(1)
