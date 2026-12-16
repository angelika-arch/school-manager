import { describe, expect, test, vi } from 'vitest';
import {
  findTrainee,
  generateId,
  sortTraineesByName,
  validateAddArgs,
  validateUpdateArgs,
} from '../src/traineeCommands.js';

const john = { id: 12345, firstName: 'John', lastName: 'Doe' };
const jane = { id: 12346, firstName: 'Jane', lastName: 'Smith' };
const ann = { id: 3, firstName: 'Ann', lastName: 'Doe' };

describe('trainee validation', () => {
  test('ADD requires a first and last name', () => {
    expect(validateAddArgs(['John'])).toBe(
      'ERROR: Must provide first and last name'
    );
    expect(validateAddArgs(['John', 'Doe'])).toBeNull();
  });

  test('UPDATE requires an id, a first name and a last name', () => {
    expect(validateUpdateArgs(['12345', 'Ann'])).toBe(
      'ERROR: Must provide ID, first name and last name'
    );
    expect(validateUpdateArgs(['12345', 'Ann', 'Lee'])).toBeNull();
  });

  test('a missing or unknown id does not match a trainee', () => {
    const trainees = [john, jane];

    expect(findTrainee(trainees, '99999')).toBeNull();
    expect(findTrainee(trainees, 'abc')).toBeNull();
    expect(findTrainee(trainees, undefined)).toBeNull();
    expect(findTrainee(trainees, '12345')).toEqual(john);
  });

  test('a new id stays inside 0..99999 and skips ids that are already used', () => {
    const random = vi.spyOn(Math, 'random');
    random.mockReturnValueOnce(0.00001);
    random.mockReturnValueOnce(0.00005);

    const id = generateId([1]);

    expect(id).toBe(5);
    expect(id).toBeGreaterThanOrEqual(0);
    expect(id).toBeLessThanOrEqual(99999);
    random.mockRestore();
  });
  test('GETALL order is last name, then first name', () => {
    expect(sortTraineesByName([john, jane, ann])).toEqual([ann, john, jane]);
  });
});
