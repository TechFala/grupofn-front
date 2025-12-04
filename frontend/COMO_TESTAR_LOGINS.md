# 🧪 Como Testar Diferentes Logins

## 📋 Credenciais de Teste

No modo desenvolvimento, você pode usar estes emails para testar diferentes perfis:

### 🔐 Credenciais por Perfil

| Perfil | Email | Senha | Dashboard |
|--------|-------|-------|-----------|
| **Admin** | `admin@teste.com` | Qualquer senha | `/admin/dashboard` |
| **Gestão** | `gestao@teste.com` | Qualquer senha | `/gestao/dashboard` |
| **Comercial** | `comercial@teste.com` | Qualquer senha | `/comercial/dashboard` |
| **Supervisor** | `supervisor@teste.com` | Qualquer senha | `/supervisor/dashboard` |
| **CS** | `cs@teste.com` | Qualquer senha | `/cs/dashboard` |
| **Cliente** | `cliente@teste.com` | Qualquer senha | `/cliente/dashboard` |

**💡 Dica:** Qualquer outro email também funciona, mas será logado como **Admin** por padrão.

---

## 🚀 Passo a Passo

### 1. Acesse a Página de Login

Abra no navegador:
```
http://localhost:3000/login
```

### 2. Digite as Credenciais

**Exemplo para testar como Gestão:**
- **Email:** `gestao@teste.com`
- **Senha:** `123456` (ou qualquer coisa)

### 3. Clique em "Entrar"

Você será redirecionado automaticamente para o dashboard do perfil correspondente.

---

## 🎯 Teste Rápido de Todos os Perfis

### Teste 1: Admin
1. Email: `admin@teste.com`
2. Senha: `123456`
3. ✅ Deve ir para: `/admin/dashboard`
4. ✅ Menu lateral mostra: Usuários, Clientes, Prospects, Empresas, Questionários, Planos, Status, Auditoria

### Teste 2: Gestão
1. Email: `gestao@teste.com`
2. Senha: `123456`
3. ✅ Deve ir para: `/gestao/dashboard`
4. ✅ Menu lateral mostra: Prospects, Clientes, Empresas, Planos, Notificações, Vídeos, Artigos, FAQs, Slides, Comentários

### Teste 3: Comercial
1. Email: `comercial@teste.com`
2. Senha: `123456`
3. ✅ Deve ir para: `/comercial/dashboard`
4. ✅ Menu lateral mostra: Prospects, Clientes, Simulações, Atribuição de Leads

### Teste 4: Supervisor
1. Email: `supervisor@teste.com`
2. Senha: `123456`
3. ✅ Deve ir para: `/supervisor/dashboard`
4. ✅ Menu lateral mostra: Gestão Onboarding, Aprovação Docs, Marcos de Entrega, Atribuir CS, Depoimentos, Serviços em Destaque, Links de Upload

### Teste 5: CS (Sucesso do Cliente)
1. Email: `cs@teste.com`
2. Senha: `123456`
3. ✅ Deve ir para: `/cs/dashboard`
4. ✅ Menu lateral mostra: Empresas, Pesquisas de Satisfação, Relacionamento

### Teste 6: Cliente
1. Email: `cliente@teste.com`
2. Senha: `123456`
3. ✅ Deve ir para: `/cliente/dashboard`
4. ✅ Menu lateral mostra: Meu Onboarding, Histórico, Upload de Documentos, Acesso a Sistemas, Treinamentos, Nossos Serviços, Notificações, Falar com CS

---

## 🔄 Como Fazer Logout

1. Clique no **ícone do usuário** no canto superior direito
2. Clique em **"Sair"** ou **"Logout"**
3. Você será redirecionado para `/login`

---

## 🎨 Alternativa: Acesso Direto (Sem Login)

Se preferir testar sem fazer login, você pode acessar diretamente as rotas:

- `http://localhost:3000/admin/dashboard`
- `http://localhost:3000/gestao/dashboard`
- `http://localhost:3000/comercial/dashboard`
- `http://localhost:3000/supervisor/dashboard`
- `http://localhost:3000/cs/dashboard`
- `http://localhost:3000/cliente/dashboard`

**⚠️ Nota:** O perfil será sempre **Admin** quando acessar diretamente (usuário mockado padrão).

---

## 🔧 Alterar Perfil do Usuário Mockado (Acesso Direto)

Se você quiser mudar o perfil padrão quando acessar diretamente (sem login), edite:

**Arquivo:** `frontend/src/contexts/AuthContext.jsx`

**Linha 30:** Altere o `perfil`:
```javascript
perfil: 'Admin' // Altere para: 'Gestão', 'Comercial', 'Supervisor', 'CS', 'Cliente'
```

**Arquivo:** `frontend/src/components/Layout/Layout.jsx`

**Linha 15:** Altere o `perfil`:
```javascript
perfil: 'Admin', // Altere aqui para testar diferentes perfis
```

Depois recarregue a página (F5).

---

## ✅ Checklist de Teste

- [ ] Login como Admin funciona
- [ ] Login como Gestão funciona
- [ ] Login como Comercial funciona
- [ ] Login como Supervisor funciona
- [ ] Login como CS funciona
- [ ] Login como Cliente funciona
- [ ] Cada perfil redireciona para o dashboard correto
- [ ] Cada perfil mostra o menu correto
- [ ] Logout funciona
- [ ] Acesso direto funciona (sem login)

---

## 🐛 Problemas Comuns

### "Erro ao fazer login"
- Verifique se o servidor está rodando (`npm run dev`)
- Verifique se o modo desenvolvimento está ativo (`MODO_DESENVOLVIMENTO = true`)

### "Redireciona para lugar errado"
- Verifique se o email está correto (case-insensitive)
- Verifique se o perfil no código corresponde ao email usado

### "Menu não muda"
- Faça logout e login novamente
- Limpe o cache do navegador (Ctrl+Shift+Delete)

---

**Agora você pode testar todos os perfis!** 🎉

