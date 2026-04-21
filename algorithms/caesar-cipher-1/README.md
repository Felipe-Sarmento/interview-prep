# Caesar Cipher

**URL:** https://www.hackerrank.com/challenges/caesar-cipher-1/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`, `math`

## Problema

Dada uma string e um inteiro k, aplique a cifra de Caesar: cada letra do alfabeto eh avancada k posicoes, mantendo maiusculas/minusculas. Caracteres nao-alfabeticos permanecem inalterados.

## Intuicao

Como estamos trabalhando com Caesar cipher, conhecimento de ASCII eh fundamental. Primeiro pesquisei como obter o codigo ASCII de um caractere (`charCodeAt`).

O primeiro passo eh validar se o caractere esta entre os intervalos `a-z` ou `A-Z`. Se nao estiver, apenas faz o append direto.

Se for uma letra, a questao eh avancar k casas no alfabeto. O desafio eh garantir que ao avancar nao ultrapassemos o limite superior (Z ou z). Se ultrapassar, precisamos voltar do inicio.

A solucao eh usar modulo: subtrair o inicio do intervalo (`a` ou `A`), somar k, aplicar `% 26` para garantir que ficamos dentro do intervalo, e depois somar o inicio de volta. Isso faz o wrap-around automaticamente.

## Complexidade

- **Tempo:** O(n) — percorremos cada caractere da string uma vez
- **Espaco:** O(n) — construimos a string resultado
