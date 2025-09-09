# Event QR Management

QR-based attendee check-in system for events.

## Solved Problem

This project demonstrates a practical portfolio implementation for qr-based attendee check-in system for events.

## Features

- Excel attendee import
- QR token generation
- Scan operation
- Daily usage control
- Scan logs
- Attendee search

## Technologies

- Category: dotnet-api
- Template: api-service
- Difficulty: large

## Architecture

The project is organized around a small but expandable production-style structure:

- `src/` contains the application source.
- `tests/` contains automated checks.
- `docs/` contains architecture and usage notes.
- `.github/workflows/` contains the CI workflow.

## Installation

Clone the repository and use the command documented for the selected technology stack.

## Environment Variables

No secrets are committed. Use local environment variables or a private `.env` file when integrating real services.

## API Usage Examples

See `docs/usage.md` for example flows and commands.

## Test Commands

Run the test command configured in the CI workflow for this project type.

## Screenshots

Screenshots can be added under `docs/screenshots/` after the UI or API demo is available.

## Planned Development Stages

- chore: initialize project structure
- feat: add core domain model
- feat: configure persistence or state layer
- feat: implement main workflow
- feat: add public interface
- test: add automated coverage
- docs: add installation and usage documentation
- ci: add build and test workflow
- feat: add validation rules for scan operation
- feat: add reporting view for daily usage control
- feat: add export or integration support for scan logs
- refactor: improve service boundaries for attendee search
- fix: handle edge cases for excel attendee import
- perf: improve query or request performance for qr token generation
- test: add integration tests for scan operation
- docs: document architecture decisions for daily usage control
- chore: add sample data for scan logs
- feat: add audit logging for attendee search

## Future Improvements

- Add production deployment notes.
- Add observability and monitoring examples.
- Add richer integration tests.
