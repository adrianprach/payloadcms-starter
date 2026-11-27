# Payload CMS + Next.js Website Starter

A production-ready [Payload CMS](https://payloadcms.com/) + [Next.js App Router](https://nextjs.org/) website starter pre-configured with MongoDB (Docker), standalone Docker builds, automated database and media backup/restore scripts, project initialization (`make init`), SEO, search, redirects, forms, and layout-builder blocks.

## Table of Contents

- [Quick Start & Initialization](#quick-start--initialization)
- [Dev vs. Prod Storage Layout](#dev-vs-prod-storage-layout)
- [Command Reference](#command-reference)
- [Deploying to Production](#deploying-to-production)
- [Backing Up Database & Media](#backing-up-database--media)
- [Restoring Database & Media](#restoring-database--media)
- [Example Use Cases](#example-use-cases)
- [Seed Behavior & Credentials](#seed-behavior--credentials)
- [Architecture & Payload CMS Features](#architecture--payload-cms-features)

---

## Quick Start & Initialization

### 1. Initialize Project & `.env`

Run `make init` to configure project identity, container names, ports, database names, and `.env` secrets in one step:

```bash
# Interactive (prompts for project values and missing .env credentials/secrets)
make init
```

Or configure everything non-interactively (any missing secrets are auto-generated with `openssl rand -hex`, written to `.env` with mode `600`, and validated via `docker compose config -q`):

```bash
make init NAME=acme PORT=3100 DEV_PORT=3100 DB=acme_db URL=https://acme.com YES=1
```

Useful flags:
- `DRY_RUN=1` — preview changes without modifying tracked files or `.env`.
- `YES=1` — skip prompts and auto-generate missing required `.env` values (`MONGO_ROOT_USERNAME=admin`, URL-safe `MONGO_ROOT_PASSWORD`, `PAYLOAD_SECRET`, `CRON_SECRET`, `PREVIEW_SECRET`).
- `SKIP_ENV=1` — update Compose/Makefile project names/ports only without creating or editing `.env`.
- Running `make init` again later preserves all existing `.env` values and only fills missing/placeholder entries.

### 2. Start Local Development

```bash
make dev
```

This starts the `payload-starter-dev` stack (`starter_app` with hot-reload + `docker compose watch`, and `starter_db` MongoDB 8) at `http://localhost:3000`. Open `/admin` to create your first admin user or seed sample content.

*(You can also run without Docker using `pnpm install && pnpm dev`, with local `DATABASE_URL=mongodb://127.0.0.1/payload_starter` and `NEXT_PUBLIC_SERVER_URL=http://localhost:3000` in `.env`.)*

---

## Dev vs. Prod Storage Layout

Dev and production keep completely separate MongoDB databases and data stores, while sharing `./public/media/` on the host:

| Stack | Compose file | App container | DB container | Database | Mongo storage | Host Mongo port |
| --- | --- | --- | --- | --- | --- | --- |
| **Dev** | `docker-compose.dev.yml` | `starter_app` (watch/HMR) | `starter_db` (no auth) | `payload_starter` | Docker volume `payload-starter-dev_mongo-data` | `127.0.0.1:27017` |
| **Prod** | `docker-compose.yml` | `starter_app` (standalone) | `starter_db` (root auth) | `starter` | Bind directory `./.data/db` | `127.0.0.1:27018` |

Both stacks mount `./public/media:/app/public/media`. MongoDB backups (`backups/db/*.archive.gz`) **do not** include uploaded files in `public/media/` — use `make media-backup` / `make media-restore` whenever migrating data between machines.

---

## Command Reference

Run `make` or `make help` to list every shortcut from [Makefile](Makefile):

| Command | Purpose |
| --- | --- |
| `make init` | Configure project name, prefix, ports, DB, URL, and create/fill `.env` |
| `make dev` / `make dev-down` | Start / stop dev stack with hot reload (data preserved) |
| `make dev-logs` / `make dev-db-logs` | Stream dev app / MongoDB logs |
| `make dev-shell` / `make dev-db` | Open shell in dev `starter_app` or `mongosh` in dev `starter_db` |
| `make dev-backup` / `make dev-restore [FILE=...]` | Back up or restore the **dev** database |
| `make dev-clean` | Stop dev stack and **delete** dev DB + `.next` cache volumes |
| `make deploy` | Server deploy: `git pull --ff-only`, build image, restart containers, prune old images |
| `make up` / `make down` / `make build` / `make restart` | Manage local/remote **prod** containers (`docker-compose.yml`) |
| `make ps` / `make logs` / `make db-logs` | Check prod status and logs |
| `make shell` / `make db` | Open shell in prod `starter_app` or `mongosh` in prod `starter_db` |
| `make backup` / `make restore [FILE=...]` | Back up or restore the **prod** database |
| `make media-backup` / `make media-restore [FILE=...]` | Archive or restore `public/media/` (fixes `nextjs:nodejs` ownership automatically) |
| `make prune` | Remove dangling Docker images and build cache older than 7 days |

---

## Deploying to Production

### First-Time Server Setup (VPS / Droplet)

```bash
git clone <your-repo-url> /path/to/app
cd /path/to/app

# 1. Configure project settings (or confirm defaults) and create .env
make init

# 2. Verify .env secrets, build the standalone image, and start starter_app + starter_db
make deploy
```

`scripts/deploy.sh` checks that `.env` exists and `MONGO_ROOT_USERNAME`, `MONGO_ROOT_PASSWORD`, and `PAYLOAD_SECRET` are non-placeholder, builds `starter_app`, swaps the container with minimal downtime, and prunes dangling images.

### Routine Code Deploys

1. Push commits from your machine: `git push`
2. Pull, rebuild, and swap containers on the server:
   ```bash
   ssh <user>@<server> "cd /path/to/app && make deploy"
   ```
   *(If you already pulled changes or deployed code without git on the server, run `./scripts/deploy.sh --no-pull`.)*

### Accessing Production Database & Logs Remotely

```bash
# View container status & logs
ssh <user>@<server> "cd /path/to/app && make ps && make logs"

# Open mongosh inside the prod container
ssh -t <user>@<server> "cd /path/to/app && make db"

# Forward prod MongoDB safely over SSH (never expose 27018 publicly in UFW/firewall)
ssh -L 27018:127.0.0.1:27018 <user>@<server>
```

---

## Backing Up Database & Media

### Production Backups

```bash
make backup         # Writes backups/db/starter_<timestamp>.archive.gz (keeps newest 14)
make media-backup   # Writes backups/media/media_<timestamp>.tar.gz (keeps newest 14)
```

- Customize retention with `KEEP=N` (e.g. `KEEP=30 make backup`, or `KEEP=0` to keep all).
- Timestamped retention only prunes auto-named `media_<ts>.tar.gz` / `<db>_<ts>.archive.gz` files; manually named files (such as `custom.tar.gz`) are left untouched.
- `make media-backup` works on both macOS (`bsdtar --no-xattrs`, `COPYFILE_DISABLE=1`) and Linux without `.DS_Store` or `._*` metadata files.

### Dev Backups

```bash
make dev-backup     # Writes backups/db/payload_starter_<timestamp>.archive.gz
make media-backup   # Back up shared public/media/
```

If you accidentally run `make backup` while `.env` is missing or only the dev stack is running, the script aborts with a clear message pointing to `make dev-backup` or `make init`.

### Nightly Automated Backups (Cron on Prod)

Add a cron job (`crontab -e`) on the production server to back up both MongoDB and uploaded media daily:

```cron
0 3 * * * cd /path/to/app && make backup >> backups/backup.log 2>&1 && make media-backup >> backups/backup.log 2>&1
```

---

## Restoring Database & Media

### Database Restore (`make restore` / `make dev-restore`)

```bash
# Interactive picker (newest archive first)
make restore

# Specific archive file
make restore FILE=backups/db/starter_20261127_030000.archive.gz

# Restore into dev instead of prod
make dev-restore FILE=backups/db/starter_20261127_030000.archive.gz

# Skip confirmation prompt (for automation)
FORCE=1 make restore FILE=backups/db/starter_20261127_030000.archive.gz
```

What `scripts/restore_mongodb.sh` does automatically:
1. Prompts you to type the target DB name (`starter` in prod, `payload_starter` in dev) unless `FORCE=1`.
2. Takes a **safety backup** (`KEEP=0`) of the target DB before overwriting it.
3. Drops the target DB cleanly and restores with `--nsFrom` -> `--nsTo`, so backups copied from **dev -> prod** (`payload_starter` -> `starter`) or **prod -> dev** (`starter` -> `payload_starter`) are renamed on the fly.
4. When targeting prod and `starter_app` is running, forces a recreate of `starter_app` (`docker compose up -d --no-deps --force-recreate starter_app`) so Next.js ISR cached pages re-render from the restored data.

### Media Restore (`make media-restore`)

```bash
# Interactive picker from backups/media/
make media-restore

# Specific media archive
make media-restore FILE=backups/media/media_20261127_030000.tar.gz

# Non-interactive
FORCE=1 make media-restore FILE=backups/media/media_20261127_030000.tar.gz
```

What `scripts/restore_media.sh` does automatically:
1. Verifies `gzip -t` and `tar -tzf` integrity **before** deleting any current media files.
2. Accepts both flat archives (`media_<ts>.tar.gz`) and `media/`-prefixed archives (`tar -czf ... -C public media`).
3. Takes a safety backup of `public/media/` before replacing it.
4. If `starter_app` is running (prod or dev), streams the archive into the container and sets `chown -R nextjs:nodejs /app/public/media` (`1001:1001`) so Payload Admin can continue modifying uploaded files on Linux/VPS hosts.

---

## Example Use Cases

### Case 1: Copy Local Dev Content & Media to Remote Production

Suppose you edited pages and uploaded new images in local dev (`make dev`) and want to push both code changes and content/media to your VPS:

```bash
# 1. On your Mac: commit/push any code or block schema changes, and create dev backups
git push
make dev-backup
make media-backup

# 2. Deploy the new code on the server first (so prod has matching collections/blocks)
ssh <user>@<server> "cd /path/to/app && make deploy"

# 3. Copy backups/ to the remote server (omit --delete so server safety backups stay safe)
rsync -avz backups/ <user>@<server>:/path/to/app/backups/

# 4. On the remote server: restore media first, then restore DB (also refreshes ISR cache)
ssh -t <user>@<server> "cd /path/to/app && make media-restore && make restore"
```

> If your dev database contained demo users (e.g., `demo-author@example.com`), remove or update their passwords in `/admin` after restoring to production.

---

### Case 2: Pull Production Data & Media Down to Local Dev

Great for debugging a production layout or testing migrations safely on your Mac:

```bash
# 1. On the remote server: take fresh snapshots
ssh <user>@<server> "cd /path/to/app && make backup && make media-backup"

# 2. Download backups to your Mac
rsync -avz <user>@<server>:/path/to/app/backups/ backups/

# 3. Ensure local dev stack is running, then restore media + DB into dev
make dev-backup                 # optional safety snapshot of local dev first
make media-restore              # select latest media archive from prod
make dev-restore                # select latest starter_*.archive.gz; auto-renames starter -> payload_starter
```

---

### Case 3: Preview the Production Container Locally Using Dev Data

Test the exact compiled standalone `Dockerfile` build with your local dev content before deploying:

```bash
# 1. Snapshot dev DB (public/media/ is already shared on disk between dev & prod)
make dev-backup

# 2. Stop dev so port 3000 is free (your dev DB volume is kept)
make dev-down

# 3. Ensure .env exists (creates missing secrets if needed), then start prod containers
make init
make up

# 4. Restore the dev DB backup into local prod DB (renames payload_starter -> starter)
make restore FILE=backups/db/payload_starter_<timestamp>.archive.gz
```

*(Note: `docker-compose.yml` defaults `NEXT_PUBLIC_SERVER_URL` to your production domain; if you temporarily change it in `docker-compose.yml` to `http://localhost:3000` for local testing, revert it before pushing.)*

When done testing prod locally, switch back anytime:

```bash
make down
make dev
```

---

### Case 4: Bootstrap a New Client Project from This Starter

```bash
git clone <starter-repo-url> acme-web && cd acme-web
make init NAME=acme PORT=3100 DEV_PORT=3100 DB=acme_db URL=https://acme.com
make dev
```

`make init` updates `docker-compose.yml`, `docker-compose.dev.yml`, `Makefile`, `package.json`, and all `scripts/*.sh` prefixes (`acme_app` / `acme_db`), generates `.env`, and validates both compose files automatically.

---

## Seed Behavior & Credentials

- Clicking **Seed your database** in `/admin` calls `POST /next/seed` ([src/endpoints/seed/index.ts](src/endpoints/seed/index.ts)).
- Seed images (`src/endpoints/seed/*.webp`) are bundled into the production image in [Dockerfile](Dockerfile) and checked via `verifyLocalSeedFiles` **before** clearing any collections, globals, or `public/media/`, so missing files fail safely without wiping data.
- Default seeded user: `demo-author@example.com` / `password`.
- **Warning:** seeding is destructive — it clears `pages`, `posts`, `media`, `categories`, `forms`, `form-submissions`, `search`, and globals (`header`, `footer`, `site`).

---

## Architecture & Payload CMS Features

### Collections

- **`users`**: Auth-enabled admin/editor users.
- **`pages`**: Draft/version-enabled pages with layout builder blocks, hero variants, SEO metadata, and on-demand revalidation hooks.
- **`posts`**: Draft/version-enabled blog posts with rich-text content, related posts, categories, and ISR revalidation.
- **`media`**: Upload collection storing assets in `public/media/` with responsive image sizes (`thumbnail`, `square`, `small`, `medium`, `large`, `xlarge`, `og`) and focal-point cropping.
- **`categories`**: Nested taxonomy via `@payloadcms/plugin-nested-docs`.

### Globals

- **`header`**: Navigation items, icons, grouping, and links.
- **`footer`**: Quick links and footer configuration.
- **`site`**: Site title, description, contact metadata, and social links (`src/Site/config.ts`).

### Core Platform Capabilities

- **Access control**: Published documents (`_status: 'published'`) are readable publicly; mutations and draft reads require authentication.
- **Draft Preview & Live Preview**: Versioned drafts + preview route + responsive breakpoints (`mobile`, `tablet`, `desktop`) inside Payload Admin.
- **On-Demand Revalidation**: `afterChange` / `afterDelete` hooks call `revalidatePath` / `revalidateTag` for Next.js App Router pages and globals (`Header`, `Footer`, `Site`).
- **Plugins**: `@payloadcms/plugin-seo`, `@payloadcms/plugin-search`, `@payloadcms/plugin-redirects`, `@payloadcms/plugin-form-builder`, `@payloadcms/plugin-nested-docs`, `@payloadcms/email-resend`, and scheduled publishing via Payload Jobs (`CRON_SECRET`).

### Source Layout

```text
src/
├── app/
│   ├── (frontend)/        # Public Next.js App Router pages & /next/seed route
│   └── (payload)/         # Payload Admin & REST/GraphQL endpoints
├── blocks/                # Composable layout-builder blocks & RenderBlocks.tsx
├── collections/           # Pages, Posts, Media, Categories, Users
├── components/            # Shared UI, Logo, Icon, BeforeLogin, Link
├── endpoints/seed/        # Local offline-safe seed script & seed images
├── Footer/                # Footer global config & components
├── Header/                # Header global config & navigation components
├── heros/                 # Page & post hero variants
├── Site/                  # Site global config
└── payload.config.ts      # Payload CMS configuration (MongoDB + Resend)
```
