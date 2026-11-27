# Docker shortcuts for dev and prod. Run `make` to list commands.
#
# Restore a specific backup:  make restore FILE=backups/db/starter_20261127_030000.archive.gz
# Nightly backup via cron:    0 3 * * * cd /path/to/app && make backup >> backups/backup.log 2>&1

SHELL := /bin/bash
.DEFAULT_GOAL := help

PROD_FILE := docker-compose.yml
DEV_FILE  := docker-compose.dev.yml
PROD := docker compose -f $(PROD_FILE)
DEV  := docker compose -f $(DEV_FILE)

# mongosh with credentials taken from the container env (dev has no auth)
MONGOSH := sh -c 'if [ -n "$$MONGO_INITDB_ROOT_USERNAME" ]; then \
  exec mongosh -u "$$MONGO_INITDB_ROOT_USERNAME" -p "$$MONGO_INITDB_ROOT_PASSWORD" --authenticationDatabase admin "$$MONGO_INITDB_DATABASE"; \
  else exec mongosh "$$MONGO_INITDB_DATABASE"; fi'

.PHONY: help init \
  dev dev-down dev-logs dev-db-logs dev-shell dev-db dev-backup dev-restore dev-clean \
  deploy build up down restart logs db-logs ps shell db backup restore \
  media-backup media-restore prune

help: ## Show this help
	@awk 'BEGIN {FS = ":.*## "} \
	  /^##@/ { printf "\n\033[1m%s\033[0m\n", substr($$0, 5) } \
	  /^[a-zA-Z_-]+:.*## / { printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)
	@echo

##@ Setup

init: ## Set name, prefix, ports, DB, URL, and .env [NAME= PREFIX= PORT= DEV_PORT= DB= URL= SKIP_ENV=1]
	@scripts/init_project.sh $(if $(NAME),--name $(NAME)) $(if $(PREFIX),--prefix $(PREFIX)) \
	  $(if $(PORT),--port $(PORT)) $(if $(DEV_PORT),--dev-port $(DEV_PORT)) $(if $(DB),--db $(DB)) $(if $(URL),--url $(URL)) \
	  $(if $(SKIP_ENV),--skip-env) $(if $(DRY_RUN),--dry-run) $(if $(YES),--yes)

##@ Development (http://localhost:3000)

dev: ## Start dev stack with hot reload (Ctrl+C to stop)
	$(DEV) up --build --watch

dev-down: ## Stop dev stack (data is kept)
	$(DEV) down

dev-logs: ## Follow dev app logs
	$(DEV) logs -f starter_app

dev-db-logs: ## Follow dev MongoDB logs
	$(DEV) logs -f starter_db

dev-shell: ## Shell into the dev app container
	$(DEV) exec starter_app sh

dev-db: ## Open mongosh on the dev database
	$(DEV) exec starter_db $(MONGOSH)

dev-backup: ## Back up the dev database
	COMPOSE_FILE=$(DEV_FILE) scripts/backup_mongodb.sh

dev-restore: ## Restore a backup into dev (e.g. a prod backup) [FILE=...]
	COMPOSE_FILE=$(DEV_FILE) scripts/restore_mongodb.sh $(FILE)

dev-clean: ## Stop dev stack and DELETE its database and caches
	$(DEV) down -v

##@ Production

deploy: ## git pull, build, restart, prune old images
	scripts/deploy.sh

build: ## Build the production image
	$(PROD) build starter_app

up: ## Build if needed and start in the background
	$(PROD) up -d --build

down: ## Stop the production stack
	$(PROD) down

restart: ## Restart the app container
	$(PROD) restart starter_app

logs: ## Follow app logs
	$(PROD) logs -f --tail=200 starter_app

db-logs: ## Follow MongoDB logs
	$(PROD) logs -f --tail=200 starter_db

ps: ## Show container status
	$(PROD) ps

shell: ## Shell into the app container
	$(PROD) exec starter_app sh

db: ## Open mongosh on the production database
	$(PROD) exec starter_db $(MONGOSH)

backup: ## Back up the production database (keeps newest 14, KEEP=N)
	scripts/backup_mongodb.sh

restore: ## Restore a backup into production [FILE=...]
	scripts/restore_mongodb.sh $(FILE)

prune: ## Remove dangling images and build cache older than a week
	docker image prune -f
	docker builder prune -f --filter until=168h

##@ Media (public/media — shared by dev and prod)

media-backup: ## Back up public/media to backups/media/ (keeps newest 14, KEEP=N)
	scripts/backup_media.sh

media-restore: ## Restore public/media from backups/media/ & fix ownership [FILE=...]
	scripts/restore_media.sh $(FILE)
