import fs from 'node:fs';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

export function loadTraineeData() {
  // Use the fs module to read the trainees.json file and return the data as a JavaScript object
}

export function saveTraineeData() {
  // Use the fs module to write the updated trainee data back to the trainees.json file
}

export function loadCourseData() {
  try {
    const data = fs.readFileSync(COURSE_DATA_FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }

    console.error('Error loading courses:', error.message);
    return [];
  }
}

export function saveCourseData(courses) {
  try {
    fs.writeFileSync(
      COURSE_DATA_FILE_PATH,
      JSON.stringify(courses, null, 2),
      'utf8'
    );

    return true;
  } catch (error) {
    console.error('Error saving courses:', error.message);
    return false;
  }
}
