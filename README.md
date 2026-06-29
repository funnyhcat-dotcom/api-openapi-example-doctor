# api-openapi-example-doctor

A zero-dependency CLI that audits OpenAPI files for useful, realistic examples.

It checks request examples, response examples, error examples, auth usage, pagination, idempotency, webhook/callback payloads, schema consistency, realistic fake values, curl snippets, validation hints, sensitive data warnings, and required-field coverage.

## Quick start

```bash
npx api-openapi-example-doctor openapi.yaml
```

## Checks

- OpenAPI 3.x detection
- request body and parameter examples
- success response examples
- error response examples
- multiple status codes
- auth/security examples
- pagination examples
- idempotency key examples
- webhook/callback examples
- schema/property consistency
- realistic fake values
- curl/raw HTTP snippets
- validation/mock/contract-test hints
- fake/redacted secrets and no real PII
- required fields covered by examples

## CI

```bash
api-openapi-example-doctor openapi.yaml --min-score 85
```

## License

MIT
