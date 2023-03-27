import { CycleSnapshot, DataBatch, PromptEntry, MoodIndicator } from './models';

const trendLabels: CycleSnapshot['trendLabel'][] = ['calm', 'rising', 'volatile', 'cooling'];
const moods: MoodIndicator['signal'][] = ['focus', 'doubt', 'curiosity', 'rest'];

const phrases = [
  'watch for the early reversal near the hourly VWAP',
  'align the calm cycle with the on-chain volume dip',
  'lean into the cooling orders once the stress gauge falls',
  'use curiosity to explore the weak support cluster',
];

const makeMood = (): MoodIndicator => ({
  signal: moods[Math.floor(Math.random() * moods.length)],
  note: phrases[Math.floor(Math.random() * phrases.length)],
});

const makeCycle = (index: number): CycleSnapshot => {
  const label = trendLabels[index % trendLabels.length];
  return {
    timestamp: new Date(Date.now() - index * 600000).toISOString(),
    trendLabel: label,
    strength: Math.round(Math.random() * 10),
    heatMap: Array.from({ length: 3 }, () => Math.random()),
  };
};

const makePrompt = (cycleIds: string[]): PromptEntry => ({
  id: `prompt-${Math.random().toString(36).substring(2, 8)}`,
  headline: 'Cycle reflection',
  relatedCycles: cycleIds,
  mood: makeMood(),
});

export const buildSampleBatch = (): DataBatch => {
  const cycles = Array.from({ length: 3 }, (_, idx) => makeCycle(idx));
  const prompts = [makePrompt(cycles.map((c) => c.timestamp))];
  return {
    cycles,
    prompts,
    generatedAt: new Date().toISOString(),
  };
};
