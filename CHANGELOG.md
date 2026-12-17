# Changelog

Each release is tagged in Git (for example `v0.2.0`), and the CI workflow runs again on the tag.

## v0.2.0

- Compose file that starts the rota service and Prometheus together, with health checks and resource limits.
- Cost report that adds up the bill by team, flags spending with no owner and fails when the total is over budget.
- CI validates the Compose file and builds the image.

## v0.1.0

- Rota rules that find clashing shifts, with unit tests.
- HTTP API with health and metrics endpoints, with API tests.
- CI workflow that checks syntax and runs the tests on every pull request and push to main.
