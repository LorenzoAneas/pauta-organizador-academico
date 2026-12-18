# Pauta — V1

## P1: escopo executado
Aplicação web estática individual para estudantes universitários organizarem atividades.
Decisão do usuário: «Vamos fazer o organizador de tarefas acadêmicas».
Autorização desta execução: «Agora realize todo o processo e registre no relatório».
Sem autenticação própria, nuvem de dados, notificações ou AVA. Hospedagem privada é apenas uma forma de acesso à aplicação. Tarefas permanecem no navegador.

## P2: requisitos e oráculos aprovados para implementação nesta sessão
- RF01: cadastrar título e disciplina com 1–120 caracteres após trim, data de calendário real AAAA-MM-DD (anos 0001–9999), prioridade baixa/media/alta; ID único e completed=false. Prazo passado e títulos repetidos permitidos.
- RF02: exibir título, disciplina, prazo, prioridade e situação, com texto seguro e mensagens distintas para lista vazia e filtros sem resultado.
- RF03: editar por ID, preservando ID e situação; edição inválida não altera a lista.
- RF04: concluir e reabrir por ID, preservando demais dados.
- RF05: excluir por ID somente após confirmação; cancelar preserva a coleção.
- RF06: combinar disciplina exata, situação (todas/pendentes/concluidas/atrasadas) e busca por título sem distinção de caixa.
- RF07: atrasada se !completed e due < today, comparando datas de calendário local normalizadas. Hoje não é atraso.
- RF08: salvar em pauta.tarefas.v1, restaurar na mesma origem; JSON ou estrutura inválida e falha de escrita geram erro sem sobrescrita automática nem sucesso falso.
- RF09: ordenar por prazo crescente, desempate pelo título em pt-BR e ID.

## P3: arquitetura e contratos
Ordem: core.js → testes de domínio → storage.js → testes de armazenamento → HTML/CSS → app.js → navegador.
- dist/core.js: funções puras normalizeTask(input), validDate(iso), isOverdue(task,today), selectTasks(tasks,filters,today), createTask(tasks,input,id), updateTask(tasks,id,input), toggleTask(tasks,id), deleteTask(tasks,id,confirmed). Retornam novos estados sem modificar a entrada; erros lançados em violações.
- dist/storage.js: loadTasks(storage), saveTasks(storage,tasks), validação de esquema e IDs únicos. localStorage é injetado, evitando dependência do browser nos testes.
- dist/app.js: eventos, renderização segura com textContent, data local, transação save-before-assign, modal e ações por ID. Se leitura inicial falhar, bloqueia gravações para preservar o conteúdo; orienta a recuperação, sem apagar automaticamente.
- dist/index.html: rótulos, formulário, filtros e diálogos nativos; dist/styles.css: responsividade e foco visível.
- tests/*.test.js: testes nativos Node.js com oráculos derivados dos RF.
- package.json: type=module, npm test (node --test), sem dependências.

## P4: plano anterior à implementação
Referência fixa: 2026-12-17. Testar título vazio/espaços/120/121; disciplina vazia; data impossível, bissexta e hoje; prioridade inválida; isolamento por ID após filtro; conclusão/reabertura; cancelamento de exclusão; filtros combinados; ordenação/desempate; preservação de entrada; persistência, JSON/esquema inválido, IDs repetidos e exceção de escrita. Interface: criar/editar/concluir/filtrar/excluir/cancelar/recarregar; teclado, tamanho móvel e texto hostil. Evidências nos logs e registro de verificação do navegador.

## Execução
Python 3: python -m http.server 8000 --directory dist
Abrir http://localhost:8000. Node.js >=20: npm test. Sem instalação npm.

## Limites
Sem backup/sincronização; perda ao limpar dados; sem controle concorrente entre abas; relógio do dispositivo influencia atrasos; não usar dados sensíveis em dispositivo compartilhado. Os testes demonstram apenas os casos exercitados.
