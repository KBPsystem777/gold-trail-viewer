# Spec: Dashboard Capability Delta

## MODIFIED Requirements

### Requirement: Transaction List Rendering

The system MUST render a vertical list of gold transaction cards and manage the fetch lifecycle efficiently.

#### Scenario: Preventing Redundant Data Fetching

- **Given** the dashboard component is mounting in development mode
- **When** the initial API call is triggered
- **Then** the system MUST ensure only one request is sent to `api/generate-transactions` during the mount phase.

### Requirement: Navigation to Specific Transaction

The system MUST allow navigating to a detailed view of a single transaction using a valid unique identifier.

#### Scenario: Tapping a Transaction Card with a Valid ID

- **Given** a list of transactions with valid `id` fields
- **When** the user taps a transaction card
- **Then** the app MUST navigate to `/transaction/{id}` where `{id}` matches the transaction's unique identifier.
- **And** the navigation MUST NOT result in an `id` value of "undefined".
