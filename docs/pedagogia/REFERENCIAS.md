# Política de referências

## Regras

1. Somente fontes reais e identificáveis: documentação oficial, especificações técnicas e material complementar com autor ou organização conhecidos.
2. Nenhum autor, livro, edição, página ou endereço é inventado.
3. Cada referência é classificada automaticamente pelo endereço (`src/app/core/academic/references.ts`):
   - **Especificação**: WHATWG, TC39 e documentos `/TR/` da W3C (normativos);
   - **Documentação**: MDN, web.dev, Chrome for Developers, páginas WAI da W3C, documentação de ferramentas;
   - **Complementar**: tutoriais, livros e guias independentes.
4. Cada aula publicada tem pelo menos duas referências; cada curso tem bibliografia básica e complementar.
5. A data de verificação (`REFERENCES_CHECKED_AT`) registra a última conferência real dos endereços: a página existe e trata do assunto citado. Endereços que não puderam ser abertos ficam em `PENDING_REFERENCE_URLS` e aparecem nas páginas com o aviso "verificação pendente"; nunca são declarados verificados.

## Situação da verificação (Etapa 10, 09/12/2026)

Registro completo, endereço por endereço: [REFERENCIAS-VERIFICACAO.md](REFERENCIAS-VERIFICACAO.md). Todos os endereços foram conferidos de novo em 09/12/2026.

| Situação                                                           | Endereços |
| ------------------------------------------------------------------ | --------- |
| Verificados por requisição direta (HTTP 200, assunto conferido)    | 423       |
| Verificado por outra via (GitHub, leitura da página)               | 1         |
| **Pendentes** (inacessíveis a partir do ambiente; não verificados) | 5         |
| **Total de endereços únicos**                                      | 429       |

A Etapa 9 contou 297 endereços; o total subiu para 429 com as aulas intermediárias produzidas na Etapa 10. Nenhum endereço novo falhou: os 5 pendentes são os mesmos da Etapa 9. Nenhum endereço da MDN redireciona; web.dev, Google Search Central e Chrome for Developers redirecionam só para a versão traduzida (`?hl=pt-br`).

## Situação da verificação (Etapa 9, 08/12/2026)

291 verificados por requisição direta, 1 por outra via e 5 pendentes, de 297.

### Problemas encontrados e corrigidos

- **`getbem.com`** (bibliografia complementar do CSS Avançado, "BEM — Block Element Modifier"): o domínio hoje é um site de cassino on-line, sem relação com BEM. A referência foi **substituída** por "Organizing your CSS" (MDN), que apresenta a metodologia BEM e foi verificada. O site oficial alternativo (`en.bem.info`) não pôde ser aberto a partir do ambiente e por isso não foi usado.
- **Endereços antigos da MDN** (60 endereços): a MDN reorganizou a área de aprendizagem (`/docs/Learn/...` → `/docs/Learn_web_development/...`) e as referências de HTML e CSS (`/Web/HTML/Element/...` → `/Web/HTML/Reference/Elements/...`, `/Web/CSS/...` → `/Web/CSS/Reference/...` e `/Web/CSS/Guides/...`). Todos foram atualizados para o endereço final do redirecionamento, preservando as âncoras. Depois da atualização, nenhum endereço da MDN redireciona.
- **web.dev e Chrome for Developers** redirecionam para a versão traduzida (`?hl=pt-br`). É só a escolha de idioma: o endereço citado foi mantido.

### Pendentes

| Endereço                                                                | Motivo                                                                            |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm | Conexão recusada pelo proxy do ambiente (403); leitura alternativa falhou por DNS |
| https://www.csszengarden.com/                                           | Idem                                                                              |
| https://css-tricks.com/snippets/css/a-guide-to-flexbox/                 | Idem                                                                              |
| https://owasp.org/www-community/attacks/xss/                            | Idem                                                                              |
| https://inclusive-components.design/                                    | Idem                                                                              |

Para concluir: abrir cada endereço em uma máquina com acesso à internet, confirmar que trata do assunto e retirá-lo de `PENDING_REFERENCE_URLS` (`src/app/core/academic/references.ts`). Se algum estiver quebrado, substituí-lo por fonte real equivalente.

### Histórico: Etapa 8 (07/12/2026)

Na Etapa 8 a rede do ambiente bloqueava quase todos os domínios, e nenhum endereço foi declarado verificado (`REFERENCES_CHECKED_AT = null`). A lista daquela etapa foi substituída pelo registro acima.
