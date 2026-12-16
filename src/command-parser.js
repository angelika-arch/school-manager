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

  // Keeps quoted arguments together, even if they contain spaces.
  const parts = trimmed.match(/"[^"]*"|\S+/g) || [];

  const cleanParts = parts.map((part) => {
    if (part.startsWith('"') && part.endsWith('"')) {
      return part.slice(1, -1);
    }
    return part;
  });

  return {
    command: cleanParts[0],
    subcommand: cleanParts[1] ?? null,
    args: cleanParts.slice(2),
  };
}
