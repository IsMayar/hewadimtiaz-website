# Project architecture

The React frontend uses feature folders, a shared layout and centralized routing.
Keep generated shadcn components in src/components/ui; shared website components
belong in src/components/shared. Company details and navigation live in src/config.

The Express backend separates app creation from server startup, validates environment
variables, mounts feature routers under /api and returns consistent JSON errors.
The health endpoint remains unchanged. Contact validation, rate limiting and SMTP
delivery will be implemented in the contact feature phase, not simulated here.

Frontend pages are routing scaffolds, not launch-ready content. Project and service
detail routes will be added alongside verified data. Translations, responsive mobile
navigation, final branding and privacy copy are later phases. No database or Redux
is needed for the current scope.

## Local checks

From the repository root:

- npm --prefix frontend ci
- npm --prefix frontend run lint
- npm --prefix frontend run build
- npm --prefix backend ci
- npm --prefix backend run lint
- npm --prefix backend run typecheck
- npm --prefix backend run test
- npm --prefix backend run build

Start each application in a separate terminal using npm --prefix frontend run dev
and npm --prefix backend run dev. Backend health: http://localhost:5000/api/health.
Production static hosting must rewrite frontend routes to index.html.
