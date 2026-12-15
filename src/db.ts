import {readFileSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {cwd} from 'node:process'

export type TodoItem = {
  done: boolean
  id: number
  task: string
}

type Database = {
  todos: TodoItem[]
}

const databasePath = resolve(cwd(), 'db.json')

function readDatabase(): Database {
  try {
    const content = readFileSync(databasePath, 'utf8').trim()
    return content ? JSON.parse(content) as Database : {todos: []}
  } catch (error) {
    if ((error as {code?: string}).code === 'ENOENT') {
      return {todos: []}
    }

    throw error
  }
}

export function addTodo(task: string): TodoItem {
  const database = readDatabase()
  const todo: TodoItem = {
    done: false,
    id: Math.max(-1, ...database.todos.map((item) => item.id)) + 1,
    task,
  }

  database.todos.push(todo)
  writeFileSync(databasePath, JSON.stringify(database, null, 2))

  return todo
}

export function getTodos(): TodoItem[] {
  return [...readDatabase().todos].sort((first: TodoItem, second: TodoItem) => first.id - second.id)
}

export function markTodoDone(id: number): TodoItem | undefined {
  const database = readDatabase()
  const todo = database.todos.find((item) => item.id === id)

  if (!todo) {
    return undefined
  }

  todo.done = true
  writeFileSync(databasePath, JSON.stringify(database, null, 2))

  return todo
}

export function removeTodoItem(id: number): TodoItem | undefined {
  const database = readDatabase()
  const index = database.todos.findIndex((item) => item.id === id)

  if (index === -1) {
    return undefined
  }

  const [todo] = database.todos.splice(index, 1)
  writeFileSync(databasePath, JSON.stringify(database, null, 2))

  return todo
}
