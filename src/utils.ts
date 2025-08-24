export function isLetter(char: string) {
  return /^[a-zA-Z_]$/.test(char);
}

export function isDigit(char: string) {
  return /^[0-9]$/.test(char);
}

export function isIdentifier(char: string) {
  return isLetter(char) || isDigit(char);
}
