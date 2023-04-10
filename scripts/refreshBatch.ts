import { buildSampleBatch } from '../src/generator';
import { summarizeBatch, renderPromptPanel } from '../src/dashboard';

const batch = buildSampleBatch();

console.log('=== TransitForge batch refresh ===');
console.log('Cycles:');
summarizeBatch(batch).forEach((line) => console.log(line));
console.log('Prompts:');
renderPromptPanel(batch).forEach((line) => console.log(line));
