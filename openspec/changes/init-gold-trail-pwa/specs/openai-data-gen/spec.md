# Spec: OpenAI Data Generation Capability

## ADDED Requirements

### Requirement: Dynamic Data Scaffolding

The system MUST generate realistic gold transaction data using LLM-aided generation.

#### Scenario: Requesting New Transactions

- **Given** an authenticated request to `/api/generate-transactions`
- **When** a `count` parameter is provided
- **Then** the system MUST call OpenAI with the specified "Gold Trail" prompt template
- **And** return a structured JSON array matching the `Transaction` and `ProvenanceStage` interfaces.

#### Scenario: Fallback to Mock Data

- **Given** the OpenAI API is unavailable or returns an error
- **When** data is requested
- **Then** the system MUST serve high-quality mock data from `lib/mockData.ts` to ensure the app remains functional.
