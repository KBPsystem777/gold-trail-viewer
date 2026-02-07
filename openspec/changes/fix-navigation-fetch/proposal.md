# Proposal: Fix Navigation and Double Fetch

## Summary

Fix the issue where `api/generate-transactions` is called twice on page load and resolve the bug where navigating to a transaction results in a `transaction/undefined` path.

## Motivation

Double fetching consumes unnecessary API credits and resources. The `undefined` navigation prevents users from accessing the provenance trail, which is a core feature of the app. Correcting these ensures a stable and cost-effective user experience.

## Capabilities

- **dashboard**: Correct navigation handling and fetch lifecycle management.
- **openai-data-gen**: Schema alignment to ensure consistent identifiers are returned.

## Risks & Mitigations

- **Identifier Mismatch**: Switching from `batchId` to `id` might break existing links. _Mitigation_: Ensure the API returns both or maps them correctly.
- **Strict Mode**: React 18 Strict Mode is helpful for catching side-effect bugs. _Mitigation_: Use a mounting ref to skip the second call instead of disabling Strict Mode.
