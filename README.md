# smart-ecommerce-automation

Base de code monorepo pour une boutique e-commerce automatisée :
- **Frontend** : Next.js + TypeScript + TailwindCSS (pages publiques, panier, admin basique).
- **Backend** : Express + TypeScript + Prisma + PostgreSQL (API REST v1, import automatique JSON, auth JWT basique).

## Prérequis
- Node.js 18+
- PostgreSQL

## Lancer le backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
# ajuster DATABASE_URL dans .env puis (optionnel) lancer une migration
npx prisma migrate dev --name init
npm run dev
```
L'API démarre sur `http://localhost:4000` (configurable via `PORT`).

### Endpoints clés
- `POST /api/v1/auth/register` / `POST /api/v1/auth/login`
- `GET /api/v1/products` (public), `POST /api/v1/products` (ADMIN/MANAGER)
- `GET /api/v1/catalog/categories|brands|suppliers`, `POST` pour créer
- `POST /api/v1/orders` (auth requis)
- `POST /api/v1/imports` (ADMIN/MANAGER) pour lancer un import JSON simulé
- `GET /health` pour le status

### Import automatisé simulé
1. Créez un fournisseur (ADMIN/MANAGER) pour récupérer son `id`.
2. Lancez l'import JSON de démonstration :
```bash
curl -X POST http://localhost:4000/api/v1/imports \
  -H "Authorization: Bearer <TOKEN_ADMIN>" \
  -H "Content-Type: application/json" \
  -d '{"supplierId": "<ID_FOURNISSEUR>"}'
```
Le fichier source est `backend/data/supplier-sample.json`. Les marges éventuelles sont lues dans `price_rules`.

## Lancer le frontend
```bash
cd frontend
npm install
npm run dev
```
Le site est accessible sur `http://localhost:3000`.

## Scripts npm
- Backend : `dev`, `build`, `start`, `prisma:generate`, `prisma:migrate`
- Frontend : `dev`, `build`, `start`, `lint`

## Variables d'environnement principales
- `DATABASE_URL` : URL PostgreSQL pour Prisma
- `JWT_SECRET` : secret pour signer les tokens
- `PORT` : port HTTP backend

## Structure
- `backend/` : API, Prisma schema, services d'import
- `frontend/` : Next.js, pages publiques/admin
- `backend/data/supplier-sample.json` : exemple de payload fournisseur pour les imports

## Roadmap courte
- Connecter Stripe en mode test et générer les factures PDF.
- Ajouter les jobs cron (panier abandonné, imports programmés).
- Étendre les rôles et les validations (DTO supplémentaires).
