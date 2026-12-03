# Contact API

POST /api/contact accepts JSON with name, email, service (empty or one of the
six published services), message and website (empty honeypot). A 200 success
means the SMTP server accepted the message, not that it reached the inbox.
Errors use JSON. The per-IP limit is five requests per fifteen minutes.
The limiter is in memory and suitable for a single backend process; use a
shared store if deploying multiple instances.

## Local setup

Copy backend/.env.example values into the private backend/.env without
overwriting existing settings. Obtain SMTP host, port and credentials from
the mailbox provider. Use port 465 with SMTP_SECURE=true for implicit TLS,
or port 587 with SMTP_SECURE=false for required STARTTLS, if the provider
supports those settings. SMTP_USER must be an authorized sender address.
Never commit SMTP_PASS. Without credentials the endpoint returns 503.

Start backend on port 5000 and frontend via Vite (which proxies /api).
Production must proxy /api to the backend or set VITE_API_BASE_URL at build
time to the backend HTTPS origin, with FRONTEND_URL set to the website origin.
Set TRUST_PROXY_HOPS only after confirming the exact trusted reverse proxy
topology; leave 0 for direct connections.

Tests use injected delivery functions and do not send real email.
After configuration, submit a real inquiry and verify receipt and reply-to.
