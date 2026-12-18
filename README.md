# Pauta — Organizador de tarefas acadêmicas

V1 estática, em português, com cadastro, edição, conclusão/reabertura, exclusão confirmada, filtros por disciplina e situação, busca e ordenação por prazo. HTML, CSS e JavaScript sem dependências externas. Dados no localStorage do navegador, chave `pauta.tarefas.v1`.

## Executar
Requer navegador moderno com módulos ES e localStorage. Abra um terminal na pasta que contém este arquivo:

```sh
python -m http.server 8000 --directory dist
```

Se necessário, use `python3` ou `py -3` conforme sua instalação. Abra `http://localhost:8000`. Não abra o HTML diretamente com file://, pois módulos podem ser bloqueados. Não é necessário `npm install`. Python é apenas o servidor estático, não parte do domínio.

## Testes
Requer Node.js 20 ou posterior. Verificado com Node.js v24.24.0 e Python 3.12.16.

```sh
npm test
node --test --test-reporter=tap tests/*.test.js
```

Há 32 testes automatizados: 28 casos de domínio e armazenamento e quatro casos complementares de revisão. Para repetir três verificações de mutação (requer Python 3 e Node.js):

```sh
python tests/mutation_check.py
```

O script modifica somente cópias temporárias e espera detectar os três defeitos deliberados. Isso não representa defeitos encontrados na versão entregue.

## Demonstração
1. Cadastre uma atividade com título, disciplina, prazo e prioridade.
2. Cadastre outra com prazo ontem; hoje não é atraso, ontem pendente é.
3. Combine disciplina, busca e situação; edite um resultado.
4. Conclua e reabra uma atividade. Concluídas não aparecem como atrasadas.
5. Exclua uma atividade: primeiro cancele, depois confirme.
6. Recarregue a página e confira os registros preservados na mesma origem.

## Organização
`PROJETO.md`: requisitos RF01–RF09 e contratos.
`dist/core.js`: regras puras e transições por ID.
`dist/storage.js`: persistência e validação do esquema.
`dist/app.js`: interface, calendário local e integração.
`dist/index.html`, `dist/styles.css`: tela responsiva.
`tests/`: suíte nativa e verificações de mutação.
`docs/`: plano, processo, evidências e limitações.

## Dados e limites
Sem contas, backup, sincronização, alertas, anexos ou integração com AVA. Cada origem (protocolo, host, porta) tem armazenamento diferente. Limpar dados do site apaga os registros. Dispositivos compartilhados não oferecem privacidade pelo aplicativo. Não armazenar dados sensíveis. Não há resolução de concorrência entre abas. Relógio incorreto afeta a classificação de atraso. Recursos acessíveis em HTML não equivalem a auditoria completa de acessibilidade.

Se dados salvos estiverem corrompidos, o programa bloqueia escrita e preserva o conteúdo original. A recuperação deve ser feita com apoio técnico pelas ferramentas do navegador, copiando o valor antes de qualquer remoção; a aplicação não promete recuperação automática. Se a gravação falhar, o estado não é confirmado como salvo.

## Documentação
Requisitos e arquitetura: PROJETO.md. Plano de testes: docs/plano-testes.md.

## Aplicação publicada
https://pauta-organizador-academico-t3.aneas-lorenzo.chatgpt.site
