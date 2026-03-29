# Day 5 - IDBI Merchant Report Dashboard

React + Vite dashboard based on the report APIs documented in the shared IDBI merchant docs.

## Included flows

- Submit report queries to `POST /idbi/sb/reports/querysubmit_user`
- Check report status with `GET /idbi/sb/reports/get_report_status/:queryId`
- Support documented modes: `both`, `excel`, `stream`
- Show request results and response headers clearly
- Keep the app focused on the APIs actually documented

## Why auth was removed

The shared docs define report endpoints and payloads, but they do not clearly define:

- login/token generation
- required auth headers
- pass-key contract
- encryption/decryption behavior

So the project now stays focused on the confirmed report flows instead of carrying an unclear auth layer.

## Run

```bash
npm install
npm run dev
```

## Notes from the docs

- `mode=both` may return a streamed dataset response
- `mode=excel` typically returns a `query_id`
- Use the returned `query_id` on the status page to fetch report readiness and signed URL metadata
