# Super Reduced String

**URL:** https://www.hackerrank.com/challenges/reduced-string/problem
**Plataforma:** HackerRank
**Dificuldade:** Easy
**Tags:** `string`

## Problema

Dada uma string, remover pares adjacentes de caracteres iguais repetidamente ate nao haver mais pares. Retornar a string final resultante. Se a string ficar vazia, retornar "Empty String".

## Intuicao

O problema e essencialmente de interpretacao. Uma vez entendido que a operacao e deletar pares de caracteres adjacentes iguais e reiniciar a busca do inicio a cada remocao, a solucao fica direta. Um loop externo controla se houve alguma delecao na iteracao atual — se houve, reseta e busca novamente do inicio. Quando nenhuma delecao ocorre, a string esta reduzida ao maximo.

## Complexidade

- **Tempo:** O(n²)
- **Espaco:** O(n)
