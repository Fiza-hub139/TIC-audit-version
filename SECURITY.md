# Security notes

## Contact endpoint
Validate and rate-limit on the server. If it is on another origin, add that origin to
`connect-src` in `public/_headers` and `vercel.json`.

## Chat API
Keep `ANTHROPIC_API_KEY` on the server. The built-in rate limit is per instance; add a host-level limit and a spending cap.
