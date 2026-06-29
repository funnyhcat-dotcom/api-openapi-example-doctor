openapi: 3.1.0
info:
  title: Example API
  version: 2026-01-01
paths:
  /customers:
    get:
      security:
        - bearerAuth: []
      parameters:
        - name: limit
          in: query
          schema: { type: integer }
          example: 25
        - name: cursor
          in: query
          schema: { type: string }
          example: cus_01J9Z8
      responses:
        '200':
          description: List customers
          content:
            application/json:
              schema:
                type: object
                required: [data, next_cursor, has_more]
                properties:
                  data: { type: array, items: { $ref: '#/components/schemas/Customer' } }
                  next_cursor: { type: string }
                  has_more: { type: boolean }
              example:
                data: [{ id: cus_123, email: ada@example.com, created_at: '2026-01-01T00:00:00Z' }]
                next_cursor: cus_456
                has_more: true
        '429':
          description: Rate limit
          content:
            application/json:
              example:
                error: { code: too_many_requests, message: Retry later, request_id: req_123 }
    post:
      parameters:
        - name: Idempotency-Key
          in: header
          schema: { type: string }
          example: idem_01J9Z8
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [email]
              properties:
                email: { type: string, format: email }
            example: { email: grace@example.com }
      responses:
        '201':
          description: Created
          content:
            application/json:
              example: { id: cus_789, email: grace@example.com }
        '422':
          description: Validation failed
          content:
            application/json:
              example: { error: { code: validation_failed, message: Email is invalid, request_id: req_456 } }
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
  schemas:
    Customer:
      type: object
      required: [id, email, created_at]
      properties:
        id: { type: string, example: cus_123 }
        email: { type: string, example: ada@example.com }
        created_at: { type: string, example: '2026-01-01T00:00:00Z' }

# Runnable snippets and governance

```bash
curl -H 'Authorization: Bearer example token, do not use real secrets' 'https://api.example.com/customers?limit=25'
```

Webhook payload example: `customer.created` event with fake test data. Examples include all required fields and avoid real PII/personal data; tokens are redacted. Validate examples with Prism mock server, Schemathesis contract tests, and generated SDK tests.
