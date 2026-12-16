import { describe, expect, test } from 'vitest';
import { parseCommand } from '../src/command-parser.js';

describe('parseCommand', () => {
  test('splits a trainee command into command, subcommand and arguments', () => {
    expect(parseCommand('TRAINEE ADD John Doe')).toEqual({
      command: 'TRAINEE',
      subcommand: 'ADD',
      args: ['John', 'Doe'],
    });
  });

  test('treats QUIT and q as exit, and leaves other casing alone', () => {
    expect(parseCommand('QUIT')).toEqual({
      command: 'QUIT',
      subcommand: null,
      args: [],
    });
    expect(parseCommand('q')).toEqual({
      command: 'QUIT',
      subcommand: null,
      args: [],
    });
    expect(parseCommand('quit').command).toBe('quit');
    expect(parseCommand('trainee add Ann Lee').command).toBe('trainee');
  });

  test('returns null for an empty line', () => {
    expect(parseCommand('')).toBeNull();
    expect(parseCommand(' ')).toBeNull();
    expect(parseCommand(null)).toBeNull();
  });

  test('keeps a command that has no subcommand', () => {
    expect(parseCommand('TRAINEE')).toEqual({
      command: 'TRAINEE',
      subcommand: null,
      args: [],
    });
  });
  test('keeps quoted arguments together', () => {
    expect(parseCommand('COURSE ADD "Intro to JavaScript" 2027-02-01')).toEqual(
      {
        command: 'COURSE',
        subcommand: 'ADD',
        args: ['Intro to JavaScript', '2027-02-01'],
      }
    );
  });
});
