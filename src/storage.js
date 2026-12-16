import fs from 'node:fs';
import chalk from 'chalk';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

export function loadTraineeData() {
  try {
    const data = fs.readFileSync(TRAINEE_DATA_FILE_PATH, 'utf8');
    const trainee = JSON.parse(data);

    if (!Array.isArray(trainee)) {
      return [];
    }
    return trainee;
  } catch (error) {
    console.log(chalk.red('Error load trainee'));
    return [];
  }
}

export function saveTraineeData(trainee) {
  try {
    fs.writeFileSync(TRAINEE_DATA_FILE_PATH, JSON.stringify(trainee, null, 2));
  } catch (error) {
    console.log(chalk.red('Error saving trainee'));
  }
}

export function loadCourseData() {
  try {
    const data = fs.readFileSync(COURSE_DATA_FILE_PATH, 'utf8');
    const courses = JSON.parse(data);

    if (!Array.isArray(courses)) {
      return [];
    }

    return courses;
  } catch (error) {
    console.log(chalk.red('Error loading courses'));
    return [];
  }
}

export function saveCourseData(courses) {
  try {
    fs.writeFileSync(COURSE_DATA_FILE_PATH, JSON.stringify(courses, null, 2));
  } catch (error) {
    console.log(chalk.red('Error saving courses'));
  }
}
