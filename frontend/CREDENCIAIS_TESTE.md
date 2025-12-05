# Credenciais de Teste - Modo Desenvolvimento

**Status:** ✅ MODO DESENVOLVIMENTO ATIVO

---

## 🔐 Como Fazer Login

### Opção 1: Use qualquer email e senha
No modo desenvolvimento, você pode usar **qualquer email e qualquer senha** que o login será aceito.

**Exemplo:**
- Email: `teste@teste.com`
- Senha: `123456` (ou qualquer coisa)

### Opção 2: Use emails específicos para diferentes perfis

Para testar diferentes perfis, use estes emails:

| Email | Perfil | Nome |
|-------|--------|------|
| `admin@teste.com` | Admin | Administrador Teste |
| `gestao@teste.com` | Gestão | Gestão Teste |
| `comercial@teste.com` | Comercial | Comercial Teste |
| `supervisor@teste.com` | Supervisor | Supervisor Teste |
| `cs@teste.com` | CS | CS Teste |
| `cliente@teste.com` | Cliente | Cliente Teste |

**Senha:** Qualquer senha funciona (ex: `123456`)

---

## 🚀 Teste Rápido

1. **Acesse:** `http://localhost:3000/login`

2. **Digite:**
   - Email: `admin@teste.com`
   - Senha: `123456`

3. **Clique em "Entrar"**

4. **Você será redirecionado para:** `/admin/dashboard`

---

## 🎯 Testar Diferentes Perfis

### Como Admin
- Email: `admin@teste.com`
- Senha: `qualquer coisa`
- Dashboard: `/admin/dashboard`

### Como Gestão
- Email: `gestao@teste.com`
- Senha: `qualquer coisa`
- Dashboard: `/gestao/dashboard`

### Como Comercial
- Email: `comercial@teste.com`
- Senha: `qualquer coisa`
- Dashboard: `/comercial/dashboard`

### Como Supervisor
- Email: `supervisor@teste.com`
- Senha: `qualquer coisa`
- Dashboard: `/supervisor/dashboard`

### Como CS
- Email: `cs@teste.com`
- Senha: `qualquer coisa`
- Dashboard: `/cs/dashboard`

### Como Cliente
- Email: `cliente@teste.com`
- Senha: `qualquer coisa`
- Dashboard: `/cliente/dashboard`

---

## ⚠️ IMPORTANTE

### Antes de Produção:

1. **Desative o Modo Desenvolvimento:**
   - `frontend/src/contexts/AuthContext.jsx` - linha 5: `MODO_DESENVOLVIMENTO = false`
   - `frontend/src/components/Layout/ProtectedRoute.jsx` - linha 5: `MODO_DESENVOLVIMENTO = false`

2. **Remova credenciais mockadas:**
   - Remova a lógica de login mockado do `AuthContext.jsx`

---

## 🔄 Alternativa: Acesso Direto (Sem Login)

Se preferir acessar diretamente sem fazer login, o `ProtectedRoute` também está configurado para permitir acesso em modo desenvolvimento.

**Acesse diretamente:**
- `http://localhost:3000/admin/dashboard`
- `http://localhost:3000/gestao/dashboard`
- etc.

---

**Agora você pode testar tudo!** 🎉



