# 🚀 Instruções Rápidas para Rodar

## ⚠️ IMPORTANTE: Você precisa estar na pasta `frontend/`

### Passo 1: Entrar na pasta frontend
```powershell
cd frontend
```

### Passo 2: Instalar dependências (se ainda não instalou)
```powershell
npm install
```

### Passo 3: Criar arquivo .env
```powershell
# Criar arquivo .env na pasta frontend com:
VITE_DIRECTUS_URL=http://localhost:8055
```

Ou copie o arquivo `.env.example`:
```powershell
copy .env.example .env
```

### Passo 4: Rodar o projeto
```powershell
npm run dev
```

O projeto abrirá automaticamente em `http://localhost:3000`

---

## ❌ Erro Comum

**Erro:** `npm error Missing script: "dev"`

**Causa:** Você está na raiz do projeto, não na pasta `frontend/`

**Solução:** 
```powershell
cd frontend
npm run dev
```

---

## ✅ Verificar se está na pasta certa

Você deve ver o arquivo `vite.config.js` quando listar os arquivos:
```powershell
dir vite.config.js
```

Se aparecer o arquivo, você está no lugar certo! ✅



