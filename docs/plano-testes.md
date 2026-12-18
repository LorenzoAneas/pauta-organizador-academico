# Plano de verificação
Base anterior à implementação: PROJETO.md, seção P4. A tabela torna explícitos os oráculos e a rastreabilidade.

| Grupo | RF | Estado/ação | Esperado |
|---|---|---|---|
| Cadastro | 01 | Dados válidos com espaços nas extremidades | trim, ID único, completed=false |
| Obrigatórios | 01 | Título vazio/espaços; disciplina vazia/espaços | Erro e coleção preservada |
| Fronteira | 01 | Título 120 e 121 caracteres | Aceita 120, rejeita 121 |
| Calendário | 01 | 29/02/2027 e 29/02/2024 | Rejeita o primeiro, aceita o segundo |
| Prioridade | 01 | urgente | Rejeita domínio inválido |
| Identidade | 01,03 | ID repetido; editar ID existente | Rejeita repetido; preserva ID e situação na edição |
| Conclusão | 04 | Concluir e reabrir | Alterna sem perder campos |
| Exclusão | 05 | Cancelar e confirmar | Mantém na primeira ação, remove só o ID na segunda |
| Atraso | 07 | Referência 17/12/2026; prazos 16,17,18/12 | Atrasada só a pendente de 16/12 |
| Filtros | 06 | Disciplina+situação+busca em caixa diferente | Interseção dos três filtros |
| Ordem | 09 | Prazos diferentes e títulos distintos no mesmo dia | Prazo crescente, depois título pt-BR |
| Persistência | 08 | Salvar e recarregar | Mesmos registros/situações na mesma origem |
| Corrupção | 08 | JSON ou esquema inválido | Erro sem sobrescrita |
| Exceção | 08 | Armazenamento lança erro | Nenhum sucesso falso |
| ID filtrado | 03,05,06 | Editar/excluir resultado filtrado | Somente o ID escolhido é alterado |
| Texto | 02 | Título contendo marcação HTML | Texto literal, sem elementos HTML inseridos |
| Responsivo | 02 | 390 px em iframe | Conteúdo legível e controles utilizáveis |

Execução automatizada: tests/core.test.js e tests/storage.test.js. Execução de interface: docs/evidencias/navegador.md. Mutações são verificação complementar e não substituem os casos originais.
