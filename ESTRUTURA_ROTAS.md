# Estrutura de Rotas - Plataforma FN

**Data:** 2025-01-27  
**Arquitetura:** Modular e Organizada

---

## 📁 Estrutura de Arquivos

```
frontend/src/
├── routes/
│   ├── index.js                 # Exporta todas as rotas
│   ├── publicRoutes.js          # Rotas públicas (9 rotas)
│   ├── authRoutes.js            # Rotas de autenticação (5 rotas)
│   ├── adminRoutes.js          # Rotas Admin (20 rotas)
│   ├── gestaoRoutes.js         # Rotas Gestão (19 rotas)
│   ├── comercialRoutes.js      # Rotas Comercial (11 rotas)
│   ├── supervisorRoutes.js     # Rotas Supervisor (13 rotas)
│   ├── csRoutes.js             # Rotas CS (9 rotas)
│   ├── clienteRoutes.js        # Rotas Cliente (17 rotas)
│   └── sharedRoutes.js         # Rotas compartilhadas (3 rotas)
├── config/
│   └── menus.js                # Configuração de menus por perfil
├── components/
│   └── Layout/
│       ├── Layout.jsx          # Componente de layout
│       └── ProtectedRoute.jsx  # Componente de rota protegida
└── App.jsx                     # Arquivo principal (limpo e simples)
```

---

## 🎯 Vantagens desta Estrutura

### 1. **Modularidade**
- Cada perfil tem seu próprio arquivo de rotas
- Fácil de encontrar e modificar rotas específicas
- Separação clara de responsabilidades

### 2. **Manutenibilidade**
- Adicionar nova rota: apenas editar o arquivo do perfil correspondente
- Remover rota: deletar do arquivo específico
- Não precisa mexer no App.jsx principal

### 3. **Escalabilidade**
- Fácil adicionar novos perfis (criar novo arquivo de rotas)
- Fácil adicionar novas rotas públicas
- Estrutura preparada para crescimento

### 4. **Organização**
- Rotas agrupadas logicamente
- Menus centralizados em um arquivo de configuração
- Código limpo e legível

---

## 📋 Total de Rotas Configuradas

- **Públicas:** 9 rotas
- **Autenticação:** 5 rotas
- **Admin:** 20 rotas
- **Gestão:** 19 rotas
- **Comercial:** 11 rotas
- **Supervisor:** 13 rotas
- **CS:** 9 rotas
- **Cliente:** 17 rotas
- **Compartilhadas:** 3 rotas

**Total: 106 rotas configuradas** ✅

---

## 🔐 Sistema de Proteção

### ProtectedRoute
- Verifica autenticação
- Verifica perfil (se necessário)
- Redireciona automaticamente
- Mostra loading durante verificação

### Layout
- Integrado com AuthContext
- Menu dinâmico baseado no perfil
- Logout funcional
- Navegação para perfil

---

## 🚀 Como Adicionar Nova Rota

### Exemplo: Adicionar rota de relatório para Admin

1. **Editar `frontend/src/routes/adminRoutes.js`:**
```javascript
import RelatorioPage from '../pages/Admin/RelatorioPage';

export const adminRoutes = [
  // ... rotas existentes
  {
    path: '/admin/relatorios',
    element: <RelatorioPage />
  }
];
```

2. **Adicionar ao menu (opcional):**
```javascript
// frontend/src/config/menus.js
export const menuItemsAdmin = [
  // ...
  {
    group: 'Relatórios',
    items: [
      { path: '/admin/relatorios', label: 'Relatórios', icon: '📊' }
    ]
  }
];
```

**Pronto!** A rota está configurada e funcionando.

---

## 📝 Notas Importantes

1. **Ordem das Rotas:** Rotas mais específicas devem vir antes das genéricas
   - `/admin/usuarios/:id` antes de `/admin/usuarios`

2. **Parâmetros de Rota:** Use `:id` para parâmetros dinâmicos
   - Acesse com `useParams()` no componente

3. **Navegação:** Use `useNavigate()` do react-router-dom
   - Exemplo: `navigate('/admin/dashboard')`

4. **Menus:** Centralizados em `config/menus.js`
   - Fácil de modificar sem tocar nas rotas

---

## ✅ Status

- ✅ Estrutura modular criada
- ✅ Todas as rotas configuradas
- ✅ Sistema de proteção implementado
- ✅ Menus por perfil configurados
- ✅ Integração com AuthContext
- ✅ Código limpo e organizado

**Pronto para uso!** 🎉



