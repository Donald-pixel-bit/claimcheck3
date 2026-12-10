# ClaimCheck

Validates healthcare insurance claim records before submission.

## Rules
- `id` must match `CLM-000000` (six digits)
- `amount` must be a positive number
- `status` must be `submitted`, `approved`, or `denied`

## Run tests
`npm test` (Node.js 22 or later)

## CI/CD
- Tests run on Node 22 and 24 for every pull request to `main`
- Merges to `main` package a bundle for the `staging` environment after manual approval
