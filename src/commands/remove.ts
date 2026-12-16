import {Command, Flags} from '@oclif/core'

import {removeTodoItem} from '../db'

export default class RemoveCommand extends Command {
  static description = `Removes a task
...
Removes a task from the list`
  static flags = {
    id: Flags.integer({char: 'n', description: 'task id', required: true}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(RemoveCommand)
    const todo = removeTodoItem(flags.id)

    if (!todo) {
      this.error(`Task with id ${flags.id} not found`)
    }

    this.log(JSON.stringify(todo))
  }
}