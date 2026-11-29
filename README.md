# ZXH OFFICIAL — ChatGPT Showdown Entry

Premium black-and-gold brand website using HTML, CSS and vanilla JavaScript.

## Included
- Responsive brand homepage with CSS 3D artwork and reduced-motion support
- Projects portfolio with category filters and search
- Live tools directory with category filters and search
- Contact form backed by persistent database records
- AI assistant backed by the AppDeploy AI service
- Owner-only admin workspace using AppDeploy authentication and server-side role enforcement
- Five end-to-end QA scenarios

## Runtime
The frontend imports `@appdeploy/client`; the backend imports `@appdeploy/sdk`. These are supplied by the AppDeploy runtime. This source is prepared for the AppDeploy `html-static` frontend template with a backend.

## Owner access
The AppDeploy app owner receives the `owner` role when signing in using the same verified email as their AppDeploy account. No shared admin password is used.

## API routes
- `GET /api/_healthcheck`
- `GET /api/public/content`
- `POST /api/contact`
- `POST /api/assistant`
- `GET /api/admin/messages` (owner only)
- `POST /api/admin/projects` (owner only)
- `POST /api/admin/tools` (owner only)

## Deployment note
This source package is ready for an AppDeploy-compatible build. Live deployment was not completed because the connected Free deployment window has expired. A deployment-enabled account or an alternate compatible hosting setup is required.
