# Guia de Rotas - Plataforma FN

**Data:** 2025-01-27  
**Status:** Projeto rodando em `http://localhost:3000`

---

## 🎯 Como Usar Este Guia

Este documento lista todas as rotas disponíveis no sistema, organizadas por perfil de usuário.

---

## 🌐 ROTAS PÚBLICAS (Não requerem login)

Acesse diretamente no navegador:

| Rota | Descrição | URL |
|------|-----------|-----|
| Home | Página inicial pública | `http://localhost:3000/` |
| Simulação | Simulação de planos | `http://localhost:3000/simulacao` |
| Resultado Simulação | Resultado da simulação | `http://localhost:3000/simulacao/resultado` |
| Contato | Página de contato | `http://localhost:3000/contato` |
| Treinamentos | Treinamentos públicos | `http://localhost:3000/treinamentos` |
| Vídeo Público | Ver vídeo específico | `http://localhost:3000/treinamentos/video/:id` |
| Artigo Público | Ver artigo específico | `http://localhost:3000/treinamentos/artigo/:id` |
| Serviços | Página de serviços | `http://localhost:3000/servicos` |
| Checklist Onboarding | Checklist antecipado | `http://localhost:3000/checklist-onboarding` |

---

## 🔐 ROTAS DE AUTENTICAÇÃO

| Rota | Descrição | URL |
|------|-----------|-----|
| Login | Tela de login | `http://localhost:3000/login` |
| Recuperar Senha | Solicitar recuperação | `http://localhost:3000/recuperar-senha` |
| Redefinir Senha | Definir nova senha | `http://localhost:3000/redefinir-senha/:token` |
| Primeiro Acesso | Definir senha inicial | `http://localhost:3000/primeiro-acesso/:token` |
| Verificação 2FA | Verificação duas etapas | `http://localhost:3000/verificacao-duas-etapas` |

---

## 👨‍💼 ROTAS ADMINISTRADOR (Admin)

**Acesso:** Após login como Admin  
**Base URL:** `http://localhost:3000/admin/`

### Dashboard
- `/admin/dashboard` - Dashboard principal

### Usuários
- `/admin/usuarios` - Lista de usuários
- `/admin/usuarios/novo` - Criar novo usuário
- `/admin/usuarios/:id` - Editar usuário

### Clientes
- `/admin/clientes` - Lista de clientes
- `/admin/clientes/novo` - Criar novo cliente
- `/admin/clientes/:id` - Editar cliente
- `/admin/clientes/:id/detalhes` - Ver detalhes do cliente

### Prospects
- `/admin/prospects` - Lista de prospects
- `/admin/prospects/novo` - Criar novo prospect
- `/admin/prospects/:id` - Editar prospect

### Empresas
- `/admin/empresas` - Lista de empresas

### Questionários
- `/admin/questionarios` - Lista de questionários
- `/admin/questionarios/novo` - Criar questionário
- `/admin/questionarios/:id` - Editar questionário
- `/admin/questionarios/:id/detalhes` - Ver detalhes
- `/admin/questionarios/:questionarioId/perguntas/novo` - Nova pergunta
- `/admin/questionarios/:questionarioId/perguntas/:id` - Editar pergunta

### Planos
- `/admin/planos` - Lista de planos
- `/admin/planos/novo` - Criar plano
- `/admin/planos/:id` - Editar plano
- `/admin/planos/:id/detalhes` - Ver detalhes

### Auditoria
- `/admin/auditoria` - Relatório de auditoria
- `/admin/auditoria/:id` - Detalhes da auditoria

### Status
- `/admin/status` - Lista de status customizados
- `/admin/status/novo` - Criar status
- `/admin/status/:id` - Editar status

---

## 📊 ROTAS GESTÃO

**Acesso:** Após login como Gestão  
**Base URL:** `http://localhost:3000/gestao/`

### Dashboard
- `/gestao/dashboard` - Dashboard PowerBI

### Gestão
- `/gestao/prospects` - Lista de prospects
- `/gestao/clientes` - Lista de clientes
- `/gestao/empresas` - Lista de empresas
- `/gestao/planos` - Lista de planos
- `/gestao/planos/:id/editar` - Editar plano

### Conteúdo
- `/gestao/notificacoes` - Lista de notificações
- `/gestao/notificacoes/novo` - Criar notificação
- `/gestao/notificacoes/:id` - Editar notificação
- `/gestao/notificacoes/relatorio` - Relatório de notificações
- `/gestao/videos` - Lista de vídeos
- `/gestao/videos/novo` - Criar vídeo
- `/gestao/videos/:id` - Editar vídeo
- `/gestao/artigos` - Lista de artigos
- `/gestao/artigos/novo` - Criar artigo
- `/gestao/artigos/:id` - Editar artigo
- `/gestao/faqs` - Lista de FAQs
- `/gestao/faqs/novo` - Criar FAQ
- `/gestao/faqs/:id` - Editar FAQ
- `/gestao/slides` - Lista de slides/posters
- `/gestao/slides/novo` - Criar slide
- `/gestao/slides/:id` - Editar slide
- `/gestao/comentarios` - Gestão de comentários
- `/gestao/treinamentos` - Gestão de treinamentos

---

## 💼 ROTAS COMERCIAL

**Acesso:** Após login como Comercial  
**Base URL:** `http://localhost:3000/comercial/`

### Dashboard
- `/comercial/dashboard` - Dashboard comercial

### Gestão
- `/comercial/prospects` - Lista de prospects
- `/comercial/prospects/:id` - Detalhes do prospect
- `/comercial/clientes` - Lista de clientes
- `/comercial/clientes/:id` - Detalhes do cliente
- `/comercial/clientes/:id/dashboard` - Dashboard do cliente (PowerBI)

### Simulações
- `/comercial/simulacao` - Criar simulação
- `/comercial/simulacoes` - Lista de simulações
- `/comercial/simulacoes/:id` - Detalhes da simulação
- `/comercial/prospects/:id/simulacao` - Preencher simulação para prospect

### Atribuição
- `/comercial/atribuicao-leads` - Atribuir leads em massa

---

## 👔 ROTAS SUPERVISOR

**Acesso:** Após login como Supervisor  
**Base URL:** `http://localhost:3000/supervisor/`

### Dashboard
- `/supervisor/dashboard` - Dashboard do supervisor

### Onboarding
- `/supervisor/onboarding` - Lista de onboarding
- `/supervisor/onboarding/:id` - Detalhes do onboarding
- `/supervisor/onboarding/:id/gestao` - Gestão do onboarding
- `/supervisor/onboarding/:id/fechamento/novo` - Criar fechamento
- `/supervisor/links-upload` - Links de upload
- `/supervisor/links-upload/novo` - Criar link
- `/supervisor/links-upload/:id` - Editar link
- `/supervisor/aprovacao-documentos` - Aprovar documentos
- `/supervisor/marcos-entrega` - Marcos de entrega
- `/supervisor/atribuir-cs` - Atribuir CS

### Conteúdo
- `/supervisor/depoimentos` - Lista de depoimentos
- `/supervisor/depoimentos/novo` - Criar depoimento
- `/supervisor/depoimentos/:id` - Editar depoimento
- `/supervisor/servicos-destaque` - Serviços em destaque

---

## 🎯 ROTAS SUcesso do Cliente (CS)

**Acesso:** Após login como CS  
**Base URL:** `http://localhost:3000/cs/`

### Dashboard
- `/cs/dashboard` - Dashboard CS

### Gestão
- `/cs/empresas` - Lista de empresas
- `/cs/clientes/:id` - Detalhes do cliente
- `/cs/clientes/:id/dashboard` - Dashboard do cliente (PowerBI)
- `/cs/clientes/:id/relacionamento` - Informações de relacionamento

### Pesquisas
- `/cs/pesquisas` - Lista de pesquisas
- `/cs/pesquisas/novo` - Criar pesquisa
- `/cs/pesquisas/:id` - Editar pesquisa
- `/cs/pesquisas/:id/respostas` - Ver respostas

### Relatórios
- `/cs/relatorios/exportar` - Exportar relatório

---

## 👤 ROTAS CLIENTE

**Acesso:** Após login como Cliente  
**Base URL:** `http://localhost:3000/cliente/`

### Dashboard
- `/cliente/dashboard` - Dashboard do cliente

### Onboarding
- `/cliente/onboarding` - Onboarding inicial
- `/cliente/onboarding/fechamento/:id` - Detalhes do fechamento
- `/cliente/upload-documentos` - Upload de documentos
- `/cliente/upload-nao-recorrente` - Upload não recorrente
- `/cliente/entrega-nao-recorrente` - Entrega não recorrente
- `/cliente/historico` - Histórico do onboarding

### Conteúdo
- `/cliente/treinamentos` - Treinamentos
- `/cliente/treinamentos/video/:id` - Ver vídeo
- `/cliente/treinamentos/artigo/:id` - Ver artigo
- `/cliente/servicos` - Nossos serviços
- `/cliente/notificacoes` - Notificações

### Simulação
- `/cliente/simulacao` - Simulação de planos
- `/cliente/simulacao/resultado` - Resultado da simulação

### Suporte
- `/cliente/tutorial` - Tutorial de primeiro acesso
- `/cliente/contato-cs` - Contato com CS
- `/cliente/acesso-sistemas` - Acesso a sistemas externos

---

## 🔗 ROTAS COMPARTILHADAS (Todos os perfis autenticados)

**Acesso:** Após login (qualquer perfil)  
**Base URL:** `http://localhost:3000/`

- `/perfil` - Meu perfil
- `/busca` - Busca global
- `/configuracoes` - Configurações

---

## 🧭 Como Navegar

### 1. **Pelo Menu Lateral (Sidebar)**
Após fazer login, o menu lateral mostra todas as rotas disponíveis para seu perfil.

### 2. **Pela URL Direta**
Digite a URL completa no navegador:
```
http://localhost:3000/admin/dashboard
```

### 3. **Por Navegação Programática**
No código, use `useNavigate()` do React Router:
```javascript
const navigate = useNavigate();
navigate('/admin/dashboard');
```

### 4. **Por Links**
Use o componente `Link` do React Router:
```javascript
import { Link } from 'react-router-dom';

<Link to="/admin/dashboard">Dashboard</Link>
```

---

## 🔐 Proteção de Rotas

- **Rotas Públicas:** Acessíveis sem login
- **Rotas de Autenticação:** Acessíveis sem login (mas específicas de auth)
- **Rotas Protegidas:** Requerem login e perfil específico
  - Admin: apenas usuários com perfil "Admin"
  - Gestão: apenas usuários com perfil "Gestão"
  - E assim por diante...

Se você tentar acessar uma rota protegida sem estar logado ou com perfil incorreto, será redirecionado automaticamente.

---

## 📝 Exemplos de Uso

### Acessar Dashboard Admin
```
http://localhost:3000/admin/dashboard
```

### Ver Lista de Clientes (Admin)
```
http://localhost:3000/admin/clientes
```

### Criar Novo Prospect (Comercial)
```
http://localhost:3000/comercial/prospects/novo
```

### Ver Vídeo de Treinamento (Cliente)
```
http://localhost:3000/cliente/treinamentos/video/123
```

---

## 🎯 Dica

**Para testar rapidamente:**
1. Acesse `http://localhost:3000/` (página pública)
2. Clique em "Login" ou acesse `/login`
3. Após login, você será redirecionado para o dashboard do seu perfil
4. Use o menu lateral para navegar

---

**Dúvidas?** Consulte o código em `frontend/src/routes/` para ver todas as rotas definidas.



