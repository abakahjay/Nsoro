# Production audit: Nsoro (frontend)

Audited 2026-11-28 with the `production-ready-app` skill. React + Vite PWA on Render (`https://nsoro-app.onrender.com`), Electron shell in `desktop/`. API: FullBackendd `/api/v1/nsoro/*` (token-scoped), audited there.

## Tests run 2026-11-28
| Check | Result |
|---|---|
| Signed-in crawl against a local FullBackendd (throwaway DB) with today's backend fixes: sign up, upload a post through `/api/v1/nsoro/posts`, open feed, profile, search, notifications, messages, watch, reels | ✅ 7/7, no 401/403/5xx, new post shown in feed and reels |
| Public pages under the **live** CSP (copied from the Render headers) | ✅ 7/7, 0 violations |
| Build | ✅ |

## Fixed
| Sev | Finding | Fix |
|---|---|---|
| 🟠 | `npm audit`: 42 (3 critical, 25 high) | `npm audit fix` + removed the unused `react-firebase-hooks` (pulled in Firebase/gRPC): 9 left, 1 high (`brace-expansion`, build tooling only) |
| 🟡 | Lint was 360 errors, mostly `react/prop-types` noise, hiding real ones; Node files linted as browser code. | `prop-types` off (as in GH-GPT), Node globals for `desktop/`, `vite.config.js`, `scripts/`. Deleted dead `src/utils/uploadImage.js` (called a hook outside a component). 36 unused-variable errors remain. |
| 🟡 | No robots/sitemap/canonical. | Added; messages, notifications, settings and admin disallowed. |

## Already good
Live headers: strict CSP (`script-src 'self'`, `connect-src`/`media-src` API only, `frame-ancestors 'none'`), HSTS preload, X-Frame-Options, Permissions-Policy (camera/mic self) · no HTML sinks; captions, comments and DMs render as text · E2E-encrypted DMs (server can't read them) · uses only token-scoped `/api/v1/nsoro/*` writes.

## Open
- The CSP lives in the Render dashboard, not in the repo: keep a copy here if it changes (current value in `../../../FullBackendd/PRODUCTION_AUDIT.md` history or the Render settings).
- 🟢 36 `no-unused-vars` lint errors; no unit tests (`vitest` finds none).
