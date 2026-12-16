import chalk from 'chalk';
import { saveTraineeData, loadTraineeData } from './storage.js';

// Generates a unique random ID that is not already in use.
export function generateId(existingIds) {
  const used = new Set(existingIds);
  let id;

  do {
    id = Math.floor(Math.random() * 100000);
  } while (used.has(id));

  return id;
}

export function validateAddArgs(args) {
  if (!args || args.length < 2 || !args[0] || !args[1]) {
    return 'ERROR: Must provide first and last name';
  }

  return null;
}

export function validateUpdateArgs(args) {
  if (!args || args.length < 3 || !args[0] || !args[1] || !args[2]) {
    return 'ERROR: Must provide ID, first name and last name';
  }

  return null;
}

// Sorts trainees by last name and then by first name.
export function sortTraineesByName(trainees) {
  return [...trainees].sort((a, b) => {
    const byLastName = a.lastName.localeCompare(b.lastName);

    if (byLastName !== 0) {
      return byLastName;
    }

    return a.firstName.localeCompare(b.firstName);
  });
}

export function findTrainee(trainees, id) {
  if (id === undefined || id === '') {
    return null;
  }
  const numberID = Number(id);
  if (Number.isNaN(numberID)) {
    return null;
  }
  return trainees.find((trainee) => trainee.id === numberID) ?? null;
}

function addTrainee(args) {
  const error = validateAddArgs(args);

  if (error) {
    console.log(chalk.red(error));
    return;
  }
  const trainees = loadTraineeData();
  const id = generateId(trainees.map((trainee) => trainee.id));
  const [firstName, lastName] = args;
  trainees.push({ id, firstName, lastName });
  saveTraineeData(trainees);
  console.log(`CREATED: ${id} ${firstName} ${lastName}`);
}

function updateTrainee(args) {
  const error = validateUpdateArgs(args);

  if (error) {
    console.log(chalk.red(error));
    return;
  }

  const [idRaw, firstName, lastName] = args;
  const trainees = loadTraineeData();
  const trainee = findTrainee(trainees, idRaw);

  if (!trainee) {
    console.log(chalk.red(`ERROR: Trainee with ID ${idRaw} does not exist`));
    return;
  }

  trainee.firstName = firstName;
  trainee.lastName = lastName;
  saveTraineeData(trainees);
  console.log(`UPDATED: ${idRaw} ${firstName} ${lastName}`);
}

function deleteTrainee(args) {
  const idRaw = args?.[0];
  const trainees = loadTraineeData();
  const trainee = findTrainee(trainees, idRaw);

  if (!trainee) {
    console.log(
      chalk.red(`ERROR: Trainee with ID ${idRaw ?? ''} does not exist`)
    );
    return;
  }

  const remaining = trainees.filter((item) => item.id !== trainee.id);
  saveTraineeData(remaining);

  console.log(
    `DELETED: ${trainee.id} ${trainee.firstName} ${trainee.lastName}`
  );
}
function fetchTrainee(args) {
  const idRaw = args?.[0];
  const trainee = findTrainee(loadTraineeData(), idRaw);

  if (!trainee) {
    console.log(chalk.red(`ERROR: Trainee with ID ${idRaw} does not exist`));
    return;
  }
  console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);

  // TODO: Implement the logic for courses
}

function fetchAllTrainees() {
  const trainees = sortTraineesByName(loadTraineeData());
  console.log('Trainees:\n');

  for (const trainee of trainees) {
    console.log(`${trainee.id}, ${trainee.firstName}, ${trainee.lastName}`);
  }
  console.log(`\nTotal: ${trainees.length}`);
}

function searchTrainees(args) {
  const trainees = loadTraineeData();
  const query = args?.[0];
  if (!query) {
    console.log(chalk.red('ERROR: Must provide a query'));
    return;
  }

  const results = trainees.filter(
    (trainee) =>
      trainee.firstName.toLowerCase().includes(query.toLowerCase()) ||
      trainee.lastName.toLowerCase().includes(query.toLowerCase())
  );

  console.log('Results:\n');

  for (const trainee of results) {
    console.log(`${trainee.id}, ${trainee.firstName}, ${trainee.lastName}`);
  }

  console.log(`\nTotal: ${results.length}`);
}

export function handleTraineeCommand(subcommand, args) {
  switch (subcommand) {
    case 'ADD':
      addTrainee(args);
      break;
    case 'UPDATE':
      updateTrainee(args);
      break;
    case 'DELETE':
      deleteTrainee(args);
      break;
    case 'GET':
      fetchTrainee(args);
      break;
    case 'GETALL':
      fetchAllTrainees();
      break;
    case 'SEARCH':
      searchTrainees(args);
      break;
    default:
      console.log(chalk.red('ERROR: Invalid command'));
  }
}
