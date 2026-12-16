export function isValidCourseName(name) {
  return typeof name === 'string' && name.trim().length > 0;
}

export function isValidStartDate(date) {
  if (typeof date !== 'string') {
    return false;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsedDate = new Date(`${date}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === date
  );
}

export function generateCourseId(courses) {
  const availableIds = 100000;

  if (courses.length >= availableIds) {
    throw new Error('No available course IDs.');
  }

  let attempts = 0;
  const maxAttempts = 100;

  while (attempts < maxAttempts) {
    const id = Math.floor(Math.random() * availableIds);

    const idExists = courses.some((course) => course.id === id);

    if (!idExists) {
      return id;
    }

    attempts++;
  }

  // Fallback: search for an available ID
  for (let id = 0; id < availableIds; id++) {
    const idExists = courses.some((course) => course.id === id);

    if (!idExists) {
      return id;
    }
  }

  throw new Error('Could not generate a unique course ID.');
}
