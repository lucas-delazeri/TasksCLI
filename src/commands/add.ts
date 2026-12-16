import {Command, Flags} from '@oclif/core'

import {addTodo} from '../db'

export default class AddCommand extends Command {
  static description = `Add a new todo
...
Adds a new todo to the existing list`
  static flags = {
    task: Flags.string({char: 'n', description: 'task', required: true}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(AddCommand)
    const todo = addTodo(flags.task)

    this.log(JSON.stringify(todo))
  }
}