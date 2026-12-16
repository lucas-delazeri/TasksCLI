# CLI de tarefas

Uma interface de linha de comando para criar, listar, concluir e remover tarefas. Os dados são armazenados localmente em `db.json`.

## Requisitos

- Node.js 18 ou superior
- npm

## Instalação e execução

No diretório `cli`, instale as dependências e compile o projeto:

```bash
npm install
npm run build
```

Execute os comandos localmente com o lançador incluído:

```bash
node ./bin/run.js <comando> [opções]
```

Para ver os comandos e suas opções:

```bash
node ./bin/run.js --help
node ./bin/run.js <comando> --help
```

## Comandos

### Adicionar uma tarefa

```bash
node ./bin/run.js add --task="Estudar TypeScript"
```

O atalho `-n` também pode ser usado para a opção `--task`:

```bash
node ./bin/run.js add -n "Estudar TypeScript"
```

O comando cria a tarefa como pendente e exibe seus dados, incluindo o ID.

### Listar tarefas

```bash
node ./bin/run.js show
```

As tarefas são exibidas por ID, com o estado `DONE` ou `NOT DONE`.

### Marcar uma tarefa como concluída

Use o ID exibido ao adicionar ou listar tarefas:

```bash
node ./bin/run.js update --id=0
```

O atalho `-n` também pode ser usado:

```bash
node ./bin/run.js update -n 0
```

### Remover uma tarefa

```bash
node ./bin/run.js remove --id=0
```

O comando exclui a tarefa permanentemente. Se o ID não existir, será exibido um erro.

## Armazenamento

O arquivo `db.json` é lido e gravado no diretório de trabalho atual — normalmente, o diretório `cli` ao executar os exemplos acima. Se o arquivo ainda não existir, ele será criado quando uma tarefa for adicionada.

Exemplo de conteúdo:

```json
{
  "todos": [
    {
      "done": false,
      "id": 0,
      "task": "Estudar TypeScript"
    }
  ]
}
```

## Desenvolvimento

Compile o TypeScript:

```bash
npm run build
```

Execute os testes:

```bash
npm test
```

Verifique o lint:

```bash
npm run lint
```
# TasksCLI
