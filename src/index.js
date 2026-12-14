import promptSync from 'prompt-sync';

import { parseCommand } from './command-parser.js';
import { handleCourseCommand } from './courseCommands.js';
import { handleTraineeCommand } from './traineeCommands.js';

const prompt = promptSync();

console.log('Welcome to School Management CLI!');

let running = true;

while (running) {
  const userInput = prompt('Enter command: ');

  if (userInput.trim() === 'QUIT' || userInput.trim() === 'q') {
    running = false;
    console.log('Goodbye!');
    continue;
  }

  const parsedCommand = parseCommand(userInput);

  if (!parsedCommand) {
    console.log('Invalid input. Please enter a command.');
    continue;
  }

  const { command, subcommand, args } = parsedCommand;

  switch (command) {
    case 'COURSE':
      handleCourseCommand(subcommand, args);
      break;

    case 'TRAINEE':
      handleTraineeCommand(subcommand, args);
      break;

    default:
      console.log('Invalid command.');
  }
}
