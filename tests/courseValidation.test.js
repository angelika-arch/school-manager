import { describe, it, expect, vi, afterEach } from 'vitest';

import {
  isValidCourseName,
  isValidStartDate,
  generateCourseId,
} from '../src/courseValidation.js';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('isValidCourseName', () => {
  it('should accept a non-empty course name', () => {
    expect(isValidCourseName('JavaScript')).toBe(true);
  });

  it('should reject an empty course name', () => {
    expect(isValidCourseName('')).toBe(false);
  });

  it('should reject a name containing only spaces', () => {
    expect(isValidCourseName('   ')).toBe(false);
  });
});

describe('isValidStartDate', () => {
  it('should accept a valid date', () => {
    expect(isValidStartDate('2027-02-01')).toBe(true);
  });

  it('should reject an impossible date', () => {
    expect(isValidStartDate('2027-02-30')).toBe(false);
  });

  it('should reject an incorrect date format', () => {
    expect(isValidStartDate('01-02-2027')).toBe(false);
  });
});

describe('generateCourseId', () => {
  it('should generate an ID between 0 and 99999', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const id = generateCourseId([]);

    expect(id).toBe(50000);
  });

  it('should not generate an ID that already exists', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const courses = [{ id: 50000 }];

    const id = generateCourseId(courses);

    expect(id).not.toBe(50000);
    expect(id).toBe(0);
  });

  it('should throw an error when all IDs are occupied', () => {
    const courses = Array(100000).fill({});

    expect(() => generateCourseId(courses)).toThrow('No available course IDs.');
  });
});
