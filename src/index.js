import promptSync from 'prompt-sync';
import chalk from 'chalk';
import { parseCommand } from './command-parser.js';
import { handleTraineeCommand } from './traineeCommands.js';
import { handleCourseCommand } from './courseCommands.js';

const prompt = promptSync({ sigint: true });

console.log('School Management CLI');
console.log('Type QUIT or q to exit.');

while (true) {
  const userInput = prompt('> ');

  if (userInput == null) {
    break;
  }

  const parsed = parseCommand(userInput);

  if (!parsed) {
    console.log(chalk.red('ERROR: Invalid command'));
    continue;
  }

  if (parsed.command === 'QUIT') {
    break;
  }

  if (parsed.command === 'TRAINEE') {
    handleTraineeCommand(parsed.subcommand, parsed.args);
    continue;
  }

  if (parsed.command === 'COURSE') {
    handleCourseCommand(parsed.subcommand, parsed.args);
    continue;
  }

  console.log(chalk.red('ERROR: Invalid command'));
}
