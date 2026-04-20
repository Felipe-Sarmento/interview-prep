# Interview Prep

Repo de preparacao para entrevistas tecnicas.

## Linguagem

- TypeScript

## Estrutura

```
algorithms/<slug>/
  solution.ts    # solucao do problema
  README.md      # documentacao da questao
```

- `<slug>` em kebab-case (ex: `grading-students`, `two-sum`)

## Template do README de cada questao

```markdown
# Nome da Questao

**URL:** <link>
**Plataforma:** HackerRank | LeetCode | outra
**Dificuldade:** Easy | Medium | Hard
**Tags:** `tag1`, `tag2`

## Problema

Resumo do que se pede.

## Intuicao

Raciocinio usado para chegar na solucao, insights, edge cases.

## Complexidade

- **Tempo:** O(?)
- **Espaco:** O(?)
```

## Tags validas

`array` `string` `hash-table` `linked-list` `stack-queue` `tree` `graph` `math` `sorting` `binary-search` `two-pointers` `sliding-window` `dynamic-programming` `greedy` `bit-manipulation`

Usar 1-3 tags por questao.

## Available Skills

### `/solution-setup`
**Use when:** Adicionando uma nova questao de algoritmo ao repo.

Defines:
- Fluxo condicional: identifica se usuario ja tem solucao ou precisa de ajuda
- Criacao automatica de `algorithms/<slug>/solution.ts` e `README.md`
- Classificacao com tags validas e preenchimento do template
- Checklist de 7 itens verificaveis

**Invoke:** `/solution-setup <URL>`

## Instrucoes para o Claude

- Ao receber uma solucao, perguntar pela URL do problema caso nao tenha sido fornecida
- Criar `solution.ts` com o codigo e `README.md` seguindo o template acima
- Slug derivado do nome da questao em kebab-case
- Preencher a intuicao explicando o raciocinio por tras da solucao
- Sempre incluir analise de complexidade
- Classificar o problema com 1-3 tags da lista de tags validas
