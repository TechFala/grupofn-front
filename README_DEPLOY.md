# Deploy - Plataforma FN Frontend

## 🐳 Docker Compose

### Pré-requisitos
- Docker
- Docker Compose

### Configuração

1. **Variáveis de Ambiente**

Crie um arquivo `.env` na raiz do projeto (ou copie o `.env.example`):

```env
VITE_DIRECTUS_URL=http://135.181.144.117:8055
VITE_DIRECTUS_TOKEN=seu-token-aqui
```

2. **Build e Execução**

```bash
# Build e start
docker-compose up -d --build

# Ver logs
docker-compose logs -f frontend

# Parar
docker-compose down

# Rebuild completo
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Portas

- Frontend: `http://localhost:3000`

### Health Check

O container possui health check automático. Verifique o status:

```bash
docker-compose ps
```

## 🚀 Deploy Manual (Linux)

### 1. Build Local

```bash
cd frontend
npm install
npm run build
```

### 2. Transferir para Servidor

```bash
# Usando SCP
scp -r dist/* usuario@servidor:/var/www/grupofn-frontend/

# Ou usando rsync
rsync -avz dist/ usuario@servidor:/var/www/grupofn-frontend/
```

### 3. Configurar Nginx no Servidor

```nginx
server {
    listen 80;
    server_name seu-dominio.com;
    
    root /var/www/grupofn-frontend;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webp)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## 📝 Notas

- O favicon está configurado como `/logo-fn.svg`
- O botão de toggle da sidebar está sempre visível
- O build otimiza automaticamente os assets para produção

