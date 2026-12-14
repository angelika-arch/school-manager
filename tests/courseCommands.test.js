import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import { handleCourseCommand } from '../src/courseCommands.js';

import { loadCourseData, saveCourseData } from '../src/storage.js';

vi.mock('../src/storage.js', () => ({
  loadCourseData: vi.fn(),
  saveCourseData: vi.fn(),
  loadTraineeData: vi.fn(),
}));

describe('Course commands', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    saveCourseData.mockReturnValue(true);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should add a new course', () => {
    loadCourseData.mockReturnValue([]);

    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    handleCourseCommand('ADD', ['Data', 'Science', '2027-05-01']);

    expect(saveCourseData).toHaveBeenCalledWith([
      {
        id: 50000,
        name: 'Data Science',
        startDate: '2027-05-01',
        participants: [],
      },
    ]);
  });

  it('should update an existing course', () => {
    const courses = [
      {
        id: 87421,
        name: 'JavaScript',
        startDate: '2027-02-01',
        participants: [],
      },
    ];

    loadCourseData.mockReturnValue(courses);

    handleCourseCommand('UPDATE', [
      '87421',
      'Python',
      'Fundamentals',
      '2027-04-01',
    ]);

    expect(saveCourseData).toHaveBeenCalledWith([
      {
        id: 87421,
        name: 'Python Fundamentals',
        startDate: '2027-04-01',
        participants: [],
      },
    ]);
  });

  it('should delete an existing course', () => {
    loadCourseData.mockReturnValue([
      {
        id: 87421,
        name: 'JavaScript',
        startDate: '2027-02-01',
        participants: [],
      },
    ]);

    handleCourseCommand('DELETE', ['87421']);

    expect(saveCourseData).toHaveBeenCalledWith([]);
  });

  it('should not delete a course that does not exist', () => {
    loadCourseData.mockReturnValue([]);

    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    handleCourseCommand('DELETE', ['99999']);

    expect(saveCourseData).not.toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith('Course not found.');
  });

  it('should not add a course with an invalid date', () => {
    loadCourseData.mockReturnValue([]);

    handleCourseCommand('ADD', ['Python', '2027-02-30']);

    expect(saveCourseData).not.toHaveBeenCalled();
  });

  it('should not update a course with an empty name', () => {
    loadCourseData.mockReturnValue([
      {
        id: 87421,
        name: 'JavaScript',
        startDate: '2027-02-01',
        participants: [],
      },
    ]);

    handleCourseCommand('UPDATE', ['87421', '', '2027-04-01']);

    expect(saveCourseData).not.toHaveBeenCalled();
  });
});
