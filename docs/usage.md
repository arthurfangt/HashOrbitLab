# Usage Notes

TransitForge is intentionally simple so that the mock data stays human-readable. The current workflow is:

1. Refresh the batch by running `ts-node scripts/refreshBatch.ts` when imagination needs a fresh idea.
2. Review the `summarizeBatch` output to spot which cycle feels strongest before bed.
3. Use the prompts to capture any raw thoughts and decide whether to keep probing or let the cycle cool.

Because this is a solo weekend project, these steps are meant to match real-life habit loops instead of trying to ship polished dashboards. The repo mirrors that cadence by keeping scripts and docs hand-editable.
