# Mars Exploration

**URL:** https://www.hackerrank.com/challenges/mars-exploration/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`

## Problema

Sami esta transmitindo mensagens SOS repetidas de Marte. Devido a interferencia cosmica, alguns caracteres da mensagem podem ser alterados. Dada a string recebida, determinar quantos caracteres foram alterados em relacao ao padrao "SOS" repetido.

## Intuicao

Quebrar o loop para analisar 3 elementos por vez, comparando cada posicao com o padrao "SOS". Cada caractere diferente do esperado conta como uma alteracao.

Inicialmente considerei contar apenas a presenca de uma falta por grupo de 3, mas percebi que cada caractere alterado deve ser contado individualmente.

## Complexidade

- **Tempo:** O(n)
- **Espaco:** O(1)
