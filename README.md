# dk-seo.com

Personal static website for Deok-Hwa (DK) Seo, built with Angular 22, Bootstrap 5, FontAwesome 7, and `ngx-markdown`.

## Prerequisites

- Node.js `^22.22.3`, `^24.15.0` (tested on Node.js 24 LTS), or `>= 26.0.0`
- npm

## Local Development

```bash
npm install
npm start
```

Open <http://localhost:4200>. To use a different port:

```bash
npm start -- --port 4205
```

## Testing

Run the Vitest unit test suite (`@angular/build:unit-test`):

```bash
npm test
```

## Production Build

Build the static bundle to `dist/dk-seo/` and update `version` / `dist/dk-seo/assets/version`:

```bash
npm run build
```

For an unoptimized build with source maps:

```bash
npm run build:debug
```

## Docker

The container uses `nginx:stable-alpine` with hardened HTTP security headers configured in `nginx.conf`.

```bash
# Build the Angular app first
npm run build

# Build and run the Docker image (served on http://localhost:4400)
npm run docker:build
npm run docker:run
```

## Configuration

Runtime settings live in `src/assets/config.json`:

- `sbCleanBlogNodeURL`: Base URL for the optional blog API backend (defaults to `""` for static hosting).
- `demoEnabled`: Boolean flag (`false` by default).

In Docker, `scripts/docker/start-nginx.sh` generates `/usr/share/nginx/html/config.json` from these environment variables:

- `SB_CLEAN_BLOG_NODE_URL`
- `DEMO_ENABLED` (`true` or `false`; defaults to `false`)

## License & Attribution

Licensed under the MIT License — see [LICENSE](LICENSE).
Originally derived from Start Bootstrap's Clean Blog Angular template.
