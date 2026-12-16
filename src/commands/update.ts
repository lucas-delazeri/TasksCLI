import {Command, Flags} from '@oclif/core'

import {markTodoDone} from '../db'

export default class UpdateCommand extends Command {
  static description = `Marks a task as done
...
Marks a task as done`
  static flags = {
    id: Flags.integer({char: 'n', description: 'task id', required: true}),
  }

  async run(): Promise<void> {
    const {flags} = await this.parse(UpdateCommand)
    const todo = markTodoDone(flags.id)

    if (!todo) {
      this.error(`Task with id ${flags.id} not found`)
    }

    this.log(JSON.stringify(todo))
  }
}