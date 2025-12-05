# Plataforma FN - Guia de Instalação

Sistema de gestão contábil desenvolvido com React e Directus.

## 🚀 Instalação Rápida

### Pré-requisitos

- Node.js 18+ e npm/yarn
- Docker e Docker Compose (opcional, para deploy)
- Acesso ao servidor Directus (ou instalação local)

### Opção 1: Desenvolvimento Local

```bash
# 1. Clone o repositório
git clone https://github.com/AbareMarketing/grupofn-front.git
cd grupofn-front

# 2. Entre na pasta do frontend
cd frontend

# 3. Instale as dependências
npm install

# 4. Configure as variáveis de ambiente
# Crie um arquivo .env na pasta frontend com:
VITE_DIRECTUS_URL=http://localhost:8055
VITE_DIRECTUS_TOKEN=seu_token_aqui

# 5. Inicie o servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:5173`

### Opção 2: Deploy com Docker

```bash
# 1. Clone o repositório
git clone https://github.com/AbareMarketing/grupofn-front.git
cd grupofn-front

# 2. Configure as variáveis de ambiente
# Crie um arquivo .env na raiz do projeto:
VITE_DIRECTUS_URL=http://135.181.144.117:8055

# 3. Execute com Docker Compose
docker-compose up -d --build

# 4. Acesse o site
# O site estará disponível em http://localhost:3000
```

### Opção 3: Build de Produção

```bash
# 1. Entre na pasta do frontend
cd frontend

# 2. Configure as variáveis de ambiente
# Crie um arquivo .env com:
VITE_DIRECTUS_URL=http://seu-servidor-directus:8055

# 3. Faça o build
npm run build

# 4. Os arquivos estarão em frontend/dist/
# Você pode servir com nginx, apache ou qualquer servidor web
```

## 📋 Variáveis de Ambiente

Crie um arquivo `.env` na pasta `frontend/` com:

```env
VITE_DIRECTUS_URL=http://localhost:8055
VITE_DIRECTUS_TOKEN=seu_token_admin_aqui
```

**Importante:** 
- `VITE_DIRECTUS_URL`: URL do servidor Directus
- `VITE_DIRECTUS_TOKEN`: Token de administrador do Directus (opcional para desenvolvimento)

## 🐳 Deploy com Docker

### Requisitos
- Docker
- Docker Compose

### Passos

1. **Configure o ambiente:**
   ```bash
   # Crie um arquivo .env na raiz do projeto
   echo "VITE_DIRECTUS_URL=http://135.181.144.117:8055" > .env
   ```

2. **Execute o Docker Compose:**
   ```bash
   docker-compose up -d --build
   ```

3. **Verifique os logs:**
   ```bash
   docker-compose logs -f frontend
   ```

4. **Pare o container:**
   ```bash
   docker-compose down
   ```

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento

# Build
npm run build        # Cria build de produção

# Preview do build
npm run preview      # Visualiza o build de produção localmente
```

## 🔧 Troubleshooting

### Erro de conexão com Directus
- Verifique se o servidor Directus está rodando
- Confirme a URL em `VITE_DIRECTUS_URL`
- Verifique se há firewall bloqueando a conexão

### Erro 403 (Forbidden)
- Configure o token de administrador em `VITE_DIRECTUS_TOKEN`
- Verifique as permissões no Directus

### Porta já em uso
- Altere a porta no `vite.config.js` ou use `npm run dev -- --port 3001`

## 📚 Documentação Adicional

- [README_DEPLOY.md](./README_DEPLOY.md) - Guia completo de deploy
- [frontend/README.md](./frontend/README.md) - Documentação do frontend
- [frontend/ENV_VARIABLES.md](./frontend/ENV_VARIABLES.md) - Variáveis de ambiente

## 🆘 Suporte

Para mais informações, consulte a documentação completa ou entre em contato com a equipe de desenvolvimento.

---

**Versão:** 1.0.0  
**Última atualização:** 2025-01-27

