import * as readline from "node:readline";
import { Lexer } from "./lexer";

const PROMPT = ">>";

const replReadLine = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export function startRepl() {
  replReadLine.question(PROMPT, (input) => {
    const lexer = new Lexer(input);
    for (let tok of lexer.getTokens()) {
      console.log(`${JSON.stringify(tok)}`);
    }
    startRepl();
  });
}
