export function parseCommand(userInput) {
  if (typeof userInput !== 'string' || userInput.trim() === '') {
    return null;
  }

  const parts = userInput.match(/"[^"]*"|\S+/g) || [];

  const cleanParts = parts.map((part) => {
    if (part.startsWith('"') && part.endsWith('"')) {
      return part.slice(1, -1);
    }

    return part;
  });

  return {
    command: cleanParts[0],
    subcommand: cleanParts[1],
    args: cleanParts.slice(2),
  };
}
