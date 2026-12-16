export function parseCommand(userInput) {
  if (typeof userInput !== 'string') {
    return null;
  }

  const trimmed = userInput.trim();

  if (trimmed === '') {
    return null;
  }

  if (trimmed === 'QUIT' || trimmed === 'q') {
    return { command: 'QUIT', subcommand: null, args: [] };
  }

  const parts = trimmed.split(/\s+/);

  return {
    command: parts[0],
    subcommand: parts[1] ?? null,
    args: parts.slice(2),
  };
}
