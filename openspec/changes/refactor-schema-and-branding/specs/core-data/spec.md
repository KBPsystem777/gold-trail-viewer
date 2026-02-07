# Spec Delta: Core Data and Branding

## MODIFIED Requirements

### Requirement: Realistic Data Schema

- The system SHALL support a gold provenance journey consisting of 8 specific stages: `branch_purchase`, `approval_payout`, `idr_creation`, `transport`, `melting`, `delivery_note`, `bsp_delivery`, and `bsp_payment`.
- Transaction identifiers SHALL follow the format `AU-V2-2026-[0001-0077]`.

#### Scenario: Transaction Detail Mapping

- **Given** a user navigates to a transaction with ID `AU-V2-2026-0001`
- **When** the spatial map loads
- **Then** it must display 8 distinct journey sites representing the realistic business flow.

### Requirement: Randomized Paginated Dashboard

- The transaction dashboard SHALL display 77 entries in a randomized order.
- The dashboard SHALL implement pagination, initially showing 10 items and allowing users to load more.

#### Scenario: Pagination Interaction

- **Given** a user is on the home screen
- **When** the user scrolls to the bottom of the first 10 items
- **Then** a "Load More" action shall be available to retrieve the next set of transactions.

### Requirement: Unified Corporate Branding

- All instances of app branding SHALL display "AuroProvenance by AuroSoft".

#### Scenario: App Initialization

- **Given** the app is loading
- **When** the loading overlay appears
- **Then** the message shall reflect "AuroSoft Secure Ledger" authentication.
