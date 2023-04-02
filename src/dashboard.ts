import { DataBatch } from './models';

const cycleIcons = {
  calm: '🧘',
  rising: '📈',
  volatile: '⚡',
  cooling: '❄️',
};

export const summarizeBatch = (batch: DataBatch) => {
  return batch.cycles.map((cycle) => {
    const icon = cycleIcons[cycle.trendLabel];
    return `${icon} ${cycle.trendLabel} (${cycle.strength}/10 at ${cycle.timestamp})`;
  });
};

export const renderPromptPanel = (batch: DataBatch) => {
  return batch.prompts.map((prompt) => {
    return `• ${prompt.headline} / moods: ${prompt.mood.signal} - "${prompt.mood.note}"`;
  });
};
