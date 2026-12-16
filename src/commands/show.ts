import {Command} from '@oclif/core'

import {getTodos} from '../db'

export default class ShowCommand extends Command {
  static description = `Shows existing tasks
...
Shows all the tasks sorted by their ids`

  async run(): Promise<void> {
    for (const todo of getTodos()) {
      const status = todo.done ? 'DONE' : 'NOT DONE'
      this.log(`${todo.id} ${status} : ${todo.task}`)
    }
  }
}