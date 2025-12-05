# 🔐 Logins Disponíveis - Plataforma Grupo FN

**Data:** 2025-01-27  
**Modo:** Temporário (apenas email, sem senha)

---

## 📋 CREDENCIAIS DE ACESSO

### ⚠️ **MODO TEMPORÁRIO**
Atualmente, o sistema está configurado para **login apenas com email** (sem validação de senha) para demonstração. A senha é opcional.

---

## 👥 PERFIS DISPONÍVEIS

### 1. **Administrador**
- **Email:** `admin@gruponf.com`
- **Senha:** (opcional - deixar em branco)
- **Perfil:** Admin
- **Acesso:** Dashboard, Usuários, Clientes, Prospects, Empresas, Questionários, Planos, Auditoria, Status Customizados

### 2. **Gestão**
- **Email:** `gestao@gruponf.com`
- **Senha:** (opcional - deixar em branco)
- **Perfil:** Gestão
- **Acesso:** Dashboard, Prospects, Clientes, Empresas, Planos (edição), Treinamentos, Notificações, Sobre Nós, Configuração de Simulação

### 3. **Comercial**
- **Email:** `comercial@gruponf.com`
- **Senha:** (opcional - deixar em branco)
- **Perfil:** Comercial
- **Acesso:** Dashboard, Prospects, Clientes, Empresas, Simulações, Atribuição de Leads

### 4. **Supervisor de Departamento**
- **Email:** `supervisor@gruponf.com`
- **Senha:** (opcional - deixar em branco)
- **Perfil:** Supervisor
- **Acesso:** Dashboard, Onboarding, Links de Upload, Aprovação de Documentos, Atribuição de CS, Marcos de Entrega, Depoimentos, Serviços em Destaque

### 5. **Sucesso do Cliente (CS)**
- **Email:** `cs@gruponf.com`
- **Senha:** (opcional - deixar em branco)
- **Perfil:** CS
- **Acesso:** Dashboard, Clientes, Empresas, Pesquisas de Satisfação, Relacionamento

### 6. **Cliente**
- **Email:** `cliente@gruponf.com`
- **Senha:** (opcional - deixar em branco)
- **Perfil:** Cliente
- **Acesso:** Dashboard, Onboarding, Upload de Documentos, Treinamentos, Serviços, Notificações, Simulação, Histórico

---

## 🔄 OUTROS EMAILS

### Emails com domínio `@gruponf.com`
- Qualquer email com domínio `@gruponf.com` será mapeado para o perfil **Admin** por padrão

### Emails de outros domínios
- Qualquer email de outro domínio será mapeado para o perfil **Cliente** por padrão

---

## 📝 INSTRUÇÕES DE USO

1. Acesse a página de login: `/login`
2. Digite o email do perfil desejado
3. Deixe o campo de senha em branco (ou preencha qualquer valor - não será validado)
4. Clique em "Entrar"
5. Você será redirecionado para o dashboard do perfil correspondente

---

## ⚠️ IMPORTANTE

- **Este é um modo temporário** para demonstração
- **Não há validação de senha** - apenas o email determina o perfil
- **Para produção**, será necessário implementar autenticação real com Directus
- **Os dados são mockados** - não há persistência real de sessão

---

## 🔐 AUTENTICAÇÃO REAL (Futuro)

Quando a autenticação real for implementada:
1. Os usuários precisarão ser criados no Directus
2. A senha será obrigatória e validada
3. O token de autenticação será gerado pelo Directus
4. A sessão será gerenciada pelo Directus

---

## 📞 SUPORTE

Para dúvidas sobre acesso ou problemas de login, entre em contato com a equipe de desenvolvimento.

