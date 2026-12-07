# Critérios de publicação e checklist de qualidade

Uma aula só aparece como disponível quando o conteúdo está em `src/app/core/data/lessons/<curso>.lessons.ts` **e** o slug está em `PUBLISHED_LESSONS`. Aulas sem conteúdo continuam no currículo como "Em preparação", nunca como aula vazia.

## Critérios obrigatórios (verificados por testes)

`lessons.data.spec.ts` recusa a publicação se faltar qualquer item:

- [ ] Pertence ao currículo e está em `PUBLISHED_LESSONS`
- [ ] Contextualização (`introduction`)
- [ ] ≥ 3 objetivos, todos com verbo classificável na Taxonomia de Bloom (sem verbos vagos)
- [ ] ≥ 1 conhecimento prévio
- [ ] Corpo com títulos e ≥ 1 trecho de código
- [ ] ≥ 1 prática orientada com ≥ 2 passos e resultado esperado
- [ ] Comparações, quando houver, na ordem inadequada → correta → melhor
- [ ] ≥ 2 erros comuns
- [ ] ≥ 2 questões de reflexão com resposta comentada
- [ ] ≥ 3 itens de síntese, ≥ 3 termos de vocabulário (sem repetição) e relação com a próxima aula
- [ ] ≥ 2 perguntas de avaliação de compreensão
- [ ] Tempo estimado entre 20 e 120 minutos
- [ ] ≥ 2 referências com endereço `https://`, título e fonte
- [ ] Código destacado sem perda de caracteres e formatação (`crases`, `**negrito**`) balanceada

Cada curso precisa ter ao menos uma comparação de implementações entre as aulas publicadas.

## Checklist de revisão humana

Conteúdo

- [ ] O conceito é explicado antes de ser exigido (o que é, por que existe, como funciona, quando usar, limites)
- [ ] Os exemplos progridem do simples ao realista e têm explicação
- [ ] A prática orientada não entrega a solução antes da tentativa
- [ ] As perguntas de reflexão pedem justificativa, não definição
- [ ] Afirmações técnicas conferidas na especificação ou na documentação oficial
- [ ] Nada de texto genérico para "aumentar" a aula
- [ ] Referências reais; nenhuma inventada (ver [REFERENCIAS.md](REFERENCIAS.md))
- [ ] Pré-requisitos e "próxima aula" citam títulos e números de módulo corretos

Linguagem

- [ ] Português claro, frases diretas, termos técnicos definidos no vocabulário
- [ ] Sem promessas de certificação, reconhecimento ou equivalência acadêmica

Compatibilidade técnica (conferir no navegador)

- [ ] Renderização correta de todos os blocos (código, comparação, prática, reflexão, vocabulário)
- [ ] Destaque de sintaxe e botão de copiar funcionando
- [ ] Navegação entre aulas, exercícios e laboratório
- [ ] Conclusão da aula e progresso atualizados no painel
- [ ] Layout em celular (360 px) e em desktop
- [ ] Tema DevMaster Blue e tema Monochrome legíveis

## Exercícios de aulas em preparação

Exercícios ligados a aulas ainda não publicadas continuam disponíveis (não se remove atividade do aluno), mas exibem um aviso de que a fundamentação ainda não foi publicada, com link para o plano de ensino. Ao publicar a aula, o aviso desaparece automaticamente.
