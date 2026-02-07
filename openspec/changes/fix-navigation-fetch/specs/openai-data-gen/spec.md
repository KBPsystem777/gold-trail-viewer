# Spec: OpenAI Data Generation Capability Delta

## MODIFIED Requirements

### Requirement: Dynamic Data Scaffolding

The system MUST generate realistic gold transaction data that adheres to the established TypeScript interfaces.

#### Scenario: Transaction Identifier Consistency

- **Given** a request for new transactions
- **When** the OpenAI model generates the response
- **Then** each transaction object MUST include both an `id` and a `batchId` field.
- **And** the `id` field MUST be used as the primary lookup key for detail pages.
