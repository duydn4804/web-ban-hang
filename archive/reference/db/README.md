# TechStore DB: Run locally

## Option A: Docker + Postgres

1. Create a docker-compose.yml (optional):

```yaml
version: '3.8'
services:
  db:
    image: postgres:14
    environment:
      POSTGRES_USER: techstore
      POSTGRES_PASSWORD: techstore
      POSTGRES_DB: techstore
    ports:
      - '5432:5432'
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```

2. Start DB and create schema

```powershell
# Start
docker compose up -d

# Apply schema
psql "postgres://techstore:techstore@localhost:5432/techstore" -f db/schema.sql

# Load sample queries
psql "postgres://techstore:techstore@localhost:5432/techstore" -f db/sample_queries.sql
```

## Option B: Supabase (hosted Postgres)
- Create a new project, open SQL editor, paste `db/schema.sql` and run.

## ORM (recommended): Prisma
```powershell
npm install prisma @prisma/client
npx prisma init
# Update datasource to your Postgres URL
# Then introspect the DB
npx prisma db pull
npx prisma generate
```

You now have a real database aligned with your UI and TypeScript models.
