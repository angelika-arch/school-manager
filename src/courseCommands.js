import { saveCourseData, loadCourseData, loadTraineeData } from './storage.js';

import {
  isValidCourseName,
  isValidStartDate,
  generateCourseId,
} from './courseValidation.js';

import chalk from 'chalk';

function addCourse(name, startDate) {
  if (!isValidCourseName(name)) {
    console.error(chalk.red('Error: Course name cannot be empty.'));
    return;
  }

  if (!isValidStartDate(startDate)) {
    console.error(
      chalk.red('Error: Start date must be a valid date in YYYY-MM-DD format.')
    );
    return;
  }

  const courses = loadCourseData();

  let id;

  try {
    id = generateCourseId(courses);
  } catch (error) {
    console.error(chalk.red(error.message));
    return;
  }

  const newCourse = {
    id,
    name: name.trim(),
    startDate,
    participants: [],
  };

  courses.push(newCourse);

  const saved = saveCourseData(courses);

  if (!saved) {
    console.error(chalk.red('Error: Could not save the course.'));
    return;
  }

  console.log('Course created successfully!');
  console.log(newCourse);
}

function updateCourse(id, name, startDate) {
  const courses = loadCourseData();

  const course = courses.find((course) => course.id === Number(id));

  if (!course) {
    console.log('Course not found.');
    return;
  }

  if (!isValidCourseName(name)) {
    console.error(chalk.red('Error: Course name cannot be empty.'));
    return;
  }

  if (!isValidStartDate(startDate)) {
    console.error(
      chalk.red('Error: Start date must be a valid date in YYYY-MM-DD format.')
    );
    return;
  }

  course.name = name.trim();
  course.startDate = startDate;

  const saved = saveCourseData(courses);

  if (!saved) {
    console.error(chalk.red('Error: Could not update the course.'));
    return;
  }

  console.log('Course updated successfully!');
  console.log(course);
}

function deleteCourse(id) {
  const courses = loadCourseData();

  const course = courses.find((course) => course.id === Number(id));

  if (!course) {
    console.log('Course not found.');
    return;
  }

  const updatedCourses = courses.filter((course) => course.id !== Number(id));

  const saved = saveCourseData(updatedCourses);

  if (!saved) {
    console.error(chalk.red('Error: Could not delete the course.'));
    return;
  }

  console.log('Course deleted successfully!');
}

function joinCourse(courseId, traineeId) {
  const courses = loadCourseData();
  const trainees = loadTraineeData();

  const course = courses.find((course) => course.id === Number(courseId));

  if (!course) {
    console.log('Course not found.');
    return;
  }

  const trainee = trainees.find((trainee) => trainee.id === Number(traineeId));

  if (!trainee) {
    console.log('Trainee not found.');
    return;
  }

  if (course.participants.includes(Number(traineeId))) {
    console.log('Trainee is already enrolled in this course.');
    return;
  }

  if (course.participants.length >= 20) {
    console.log('Course is full. Maximum capacity is 20 trainees.');
    return;
  }

  const enrolledCourses = courses.filter((course) =>
    course.participants.includes(Number(traineeId))
  );

  if (enrolledCourses.length >= 5) {
    console.log('Trainee cannot join more than 5 courses.');
    return;
  }

  course.participants.push(Number(traineeId));

  saveCourseData(courses);

  console.log('Trainee successfully enrolled!');
}

function leaveCourse(courseId, traineeId) {
  const courses = loadCourseData();

  const course = courses.find((course) => course.id === Number(courseId));

  if (!course) {
    console.log('Course not found.');
    return;
  }

  if (!course.participants.includes(Number(traineeId))) {
    console.log('Trainee is not enrolled in this course.');
    return;
  }

  course.participants = course.participants.filter(
    (id) => id !== Number(traineeId)
  );

  saveCourseData(courses);

  console.log('Trainee successfully removed from the course!');
}

function getCourse(id) {
  const courses = loadCourseData();

  const course = courses.find((course) => course.id === Number(id));

  if (!course) {
    console.log('Course not found.');
    return;
  }

  console.log('Course details:');
  console.log(`ID: ${course.id}`);
  console.log(`Name: ${course.name}`);
  console.log(`Start date: ${course.startDate}`);
  console.log(`Participants: ${course.participants.join(', ')}`);
}

function getAllCourses() {
  const courses = loadCourseData();

  if (courses.length === 0) {
    console.log('No courses found.');
    return;
  }

  console.log('All courses:');

  courses.forEach((course) => {
    console.log('--------------------');
    console.log(`ID: ${course.id}`);
    console.log(`Name: ${course.name}`);
    console.log(`Start date: ${course.startDate}`);
    console.log(`Participants: ${course.participants.join(', ')}`);
  });
}

export function handleCourseCommand(subcommand, args) {
  switch (subcommand) {
    case 'ADD':
      addCourse(args.slice(0, -1).join(' '), args.at(-1));
      break;

    case 'UPDATE':
      updateCourse(args[0], args.slice(1, -1).join(' '), args.at(-1));
      break;

    case 'DELETE':
      deleteCourse(args[0]);
      break;

    case 'JOIN':
      joinCourse(args[0], args[1]);
      break;

    case 'LEAVE':
      leaveCourse(args[0], args[1]);
      break;

    case 'GET':
      getCourse(args[0]);
      break;

    case 'GET_ALL':
      getAllCourses();
      break;

    default:
      console.log('Invalid course command.');
  }
}
