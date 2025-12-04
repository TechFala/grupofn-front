# Como Testar as Rotas - Guia Prático

**Projeto rodando em:** `http://localhost:3000`

---

## 🚀 Teste Rápido

### 1. **Testar Rotas Públicas (Sem Login)**

Abra no navegador:
- `http://localhost:3000/` - Home pública
- `http://localhost:3000/simulacao` - Simulação
- `http://localhost:3000/contato` - Contato
- `http://localhost:3000/treinamentos` - Treinamentos

**✅ Essas devem funcionar imediatamente!**

---

### 2. **Testar Login**

1. Acesse: `http://localhost:3000/login`
2. **Nota:** Como ainda não temos API conectada, o login está usando dados simulados
3. Para testar, você pode:
   - Modificar temporariamente o `LoginPage.jsx` para aceitar qualquer email/senha
   - Ou implementar um modo de desenvolvimento que bypassa autenticação

---

### 3. **Testar Rotas Protegidas (Após Login)**

**IMPORTANTE:** As rotas protegidas redirecionam para `/login` se você não estiver autenticado.

**Para testar sem API:**

1. **Opção 1 - Modificar temporariamente o ProtectedRoute:**
   - Abra `frontend/src/components/Layout/ProtectedRoute.jsx`
   - Comente a verificação de autenticação temporariamente:
   ```javascript
   // if (!isAuthenticated) {
   //   return <Navigate to="/login" replace />;
   // }
   ```

2. **Opção 2 - Simular autenticação:**
   - No `AuthContext.jsx`, defina `isAuthenticated = true` temporariamente
   - Defina um `user` mockado com o perfil desejado

---

## 🎯 Rotas para Testar por Perfil

### Como Admin
```
http://localhost:3000/admin/dashboard
http://localhost:3000/admin/clientes
http://localhost:3000/admin/usuarios
```

### Como Gestão
```
http://localhost:3000/gestao/dashboard
http://localhost:3000/gestao/notificacoes
http://localhost:3000/gestao/videos
```

### Como Comercial
```
http://localhost:3000/comercial/dashboard
http://localhost:3000/comercial/prospects
http://localhost:3000/comercial/simulacoes
```

### Como Cliente
```
http://localhost:3000/cliente/dashboard
http://localhost:3000/cliente/onboarding
http://localhost:3000/cliente/treinamentos
```

---

## 🔍 Verificar se Rota Existe

### No Código:
1. Abra `frontend/src/routes/`
2. Procure o arquivo correspondente ao perfil
3. Verifique se a rota está listada

### No Navegador:
1. Abra o DevTools (F12)
2. Vá na aba "Console"
3. Tente acessar a rota
4. Veja se há erros

---

## ⚠️ Problemas Comuns

### "Página não encontrada"
- Verifique se a rota está definida em `frontend/src/routes/`
- Verifique se está no `App.jsx`
- Verifique se o caminho está correto (case-sensitive)

### "Redirecionado para /login"
- A rota está protegida
- Você precisa estar autenticado
- Use uma das opções acima para testar

### "Erro ao carregar"
- Verifique o console do navegador (F12)
- Veja se há erros de importação
- Verifique se o componente da página existe

---

## 📋 Checklist de Teste

- [ ] Rotas públicas funcionam
- [ ] Página de login carrega
- [ ] Após login, redireciona para dashboard correto
- [ ] Menu lateral mostra rotas do perfil
- [ ] Navegação entre páginas funciona
- [ ] Rotas protegidas bloqueiam acesso não autorizado

---

## 🎯 Próximo Passo

**Agora que o projeto está rodando:**
1. Teste as rotas públicas
2. Teste o login (mesmo que simulado)
3. Navegue pelas telas
4. Verifique se há erros no console

**Depois podemos:**
- Conectar com a API real
- Substituir dados simulados
- Adicionar componentes de feedback

