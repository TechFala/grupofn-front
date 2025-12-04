# Como Rodar o Projeto - Plataforma FN

**Data:** 2025-01-27

---

## 🚀 Passo a Passo

### 1. **Instalar Dependências**

```bash
# Entrar na pasta do frontend
cd frontend

# Instalar dependências
npm install
```

### 3. **Configurar Variáveis de Ambiente**

**Opção 1 - Copiar arquivo exemplo:**
```powershell
# Na pasta frontend
copy .env.example .env
```

**Opção 2 - Criar manualmente:**
Crie um arquivo chamado `.env` na pasta `frontend/` com o conteúdo:
```
VITE_DIRECTUS_URL=http://localhost:8055
```

**Importante:** Substitua `http://localhost:8055` pela URL real do seu Directus.

### 4. **Rodar o Projeto**

```powershell
# Ainda na pasta frontend
npm run dev
```

O projeto estará disponível em: `http://localhost:3000` (conforme configurado no vite.config.js)

---

## ⚠️ Problemas Comuns

### Erro: "Missing script: dev"

**Causa:** Você está tentando rodar na raiz do projeto ao invés da pasta `frontend/`

**Solução:**
```powershell
# Verificar se está na pasta certa
cd frontend

# Verificar se o arquivo vite.config.js existe
dir vite.config.js

# Se aparecer o arquivo, você está no lugar certo!
npm run dev
```

### Erro: "Cannot find module"

**Causa:** Dependências não instaladas

**Solução:**
```bash
cd frontend
npm install
```

### Erro: "Network Error" ou "Failed to fetch"

**Causa:** URL do Directus incorreta ou Directus não está rodando

**Solução:**
1. Verificar se o Directus está rodando
2. Verificar a URL no arquivo `.env`
3. Verificar se a URL está acessível

---

## 📋 Scripts Disponíveis

No `package.json` do frontend:

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Preview do build de produção
- `npm run lint` - Executa linter

---

## 🔧 Estrutura de Pastas

```
PROJETO CONTABILIDADE FN/
├── frontend/          # ← Você precisa estar AQUI para rodar
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── .env          # ← Criar este arquivo
└── ...
```

---

## ✅ Checklist Antes de Rodar

- [ ] Entrou na pasta `frontend/`
- [ ] Executou `npm install`
- [ ] Criou arquivo `.env` com `VITE_DIRECTUS_URL`
- [ ] Directus está rodando (se for usar API real)
- [ ] Executou `npm run dev`

---

## 🎯 Próximos Passos Após Rodar

1. **Testar navegação** - Verificar se as rotas funcionam
2. **Testar login** - Verificar autenticação
3. **Substituir dados simulados** - Conectar com API real

---

**Dúvidas?** Verifique o arquivo `O_QUE_FALTA_FAZER.md` para ver o que ainda precisa ser feito.

