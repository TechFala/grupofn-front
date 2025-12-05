# Solução do Problema "vite não é reconhecido"

## 🔍 Problema

Erro: `'vite' não é reconhecido como um comando interno ou externo`

## ✅ Solução

O problema era que as dependências não estavam instaladas. O `node_modules` não existia.

### Passos para resolver:

1. **Entrar na pasta frontend:**
```powershell
cd frontend
```

2. **Instalar dependências:**
```powershell
npm install
```

3. **Aguardar instalação completa** (pode levar alguns minutos)

4. **Rodar o projeto:**
```powershell
npm run dev
```

## 📋 Verificação

Para verificar se está tudo certo:

```powershell
# Verificar se node_modules existe
Test-Path node_modules

# Deve retornar: True

# Verificar se vite está instalado
Test-Path node_modules\.bin\vite.cmd

# Deve retornar: True
```

## ⚠️ Se ainda não funcionar

1. **Limpar cache e reinstalar:**
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

2. **Verificar versão do Node:**
```powershell
node --version
# Deve ser 18 ou superior
```

3. **Verificar se npm está funcionando:**
```powershell
npm --version
```

## ✅ Status Atual

- ✅ Dependências instaladas
- ✅ node_modules criado
- ✅ Vite deve estar disponível agora

**Tente rodar `npm run dev` novamente!**



