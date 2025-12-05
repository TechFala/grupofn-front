# Variáveis de Ambiente

## Produção

Crie um arquivo `.env.production` na pasta `frontend/`:

```env
VITE_DIRECTUS_URL=http://seu-servidor-directus:8055
VITE_DIRECTUS_TOKEN=seu-token-aqui
```

## Desenvolvimento

Crie um arquivo `.env` na pasta `frontend/`:

```env
VITE_DIRECTUS_URL=http://localhost:8055
VITE_DIRECTUS_TOKEN=seu-token-aqui
```

## Docker

As variáveis podem ser passadas via `docker-compose.yml` ou arquivo `.env` na raiz do projeto.

