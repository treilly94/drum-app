.PHONY: install dev build lint typecheck test format preview

install: ## Install dependencies
	bun install

dev: ## Start the dev server on http://localhost:3000
	bun run dev

build: ## Production build
	bun run build

typecheck: ## Type-check the project
	bun run typecheck

lint: ## Run Biome check
	bun run lint

test: ## Run the test suite
	bun test

format: ## Check/format with Biome
	bun run format

preview: ## Preview the production build
	bun run preview
