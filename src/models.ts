export type CycleSnapshot = {
  timestamp: string;
  trendLabel: 'calm' | 'rising' | 'volatile' | 'cooling';
  strength: number; // 0 to 10 scale for how strong the cycle feels
  heatMap: number[];
};

export type MoodIndicator = {
  signal: 'focus' | 'doubt' | 'curiosity' | 'rest';
  note: string;
};

export type PromptEntry = {
  id: string;
  headline: string;
  relatedCycles: string[];
  mood: MoodIndicator;
};

export type DataBatch = {
  cycles: CycleSnapshot[];
  prompts: PromptEntry[];
  generatedAt: string;
};
