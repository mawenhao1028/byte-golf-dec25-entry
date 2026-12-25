import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';

const inputDir = '/input';
const outputDir = '/output';

const entries = readdirSync(inputDir);
if (entries.length === 0) {
  process.exit(0);
}

const id = entries[0].replace(/\.in$/, '');
const inputPath = `${inputDir}/${entries[0]}`;
const outputPath = `${outputDir}/${id}.out`;

const input = readFileSync(inputPath, 'utf-8');

// Empty input yields an empty answer file that still gets written.
if (input === '') {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, '');
  process.exit(0);
}

const lines = input.split('\n');

// A trailing LF produces a final empty element; that element is not a line.
// All other elements, including a final partial line without LF, are lines.
const outputLines: string[] = [];
const lastIndex = lines.length - 1;

for (let i = 0; i < lines.length; i += 1) {
  if (i === lastIndex && input.endsWith('\n')) {
    continue;
  }

  outputLines.push(reverseByCodePoint(lines[i]));
}

const output = outputLines.join('\n') + '\n';

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, output);

function reverseByCodePoint(text: string): string {
  return [...text].reverse().join('');
}
