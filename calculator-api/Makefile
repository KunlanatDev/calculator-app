# Database Configuration
export GOOSE_DRIVER=postgres
export GOOSE_DBSTRING=user=postgres password=postgres dbname=calculator host=localhost port=5435 sslmode=disable

GOOSE_DIR=db/migrations

.PHONY: migrate-up migrate-down gen-pdf

migrate-up:
	goose -dir $(GOOSE_DIR) up

migrate-down:
	goose -dir $(GOOSE_DIR) down

gen-pdf:
	npx --yes md-to-pdf $(FILE)
