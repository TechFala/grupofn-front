# 🔐 Como Criar Usuários e Fazer Login

## 📋 Resumo

Você pode usar **usuários do Directus diretamente** para fazer login no sistema. O sistema mapeia os **roles (papéis)** do Directus para os perfis da aplicação.

## 🎯 Passo a Passo

### 1. Acessar o Directus Admin

1. Acesse: `http://135.181.144.117:8055/admin`
2. Faça login com as credenciais de administrador do Directus

### 2. Criar Roles (Papéis) no Directus

O sistema espera os seguintes nomes de roles:

- **Admin** - Acesso total ao sistema
- **Gestão** - Dashboard e gestão de conteúdo
- **Comercial** - Gestão de leads e clientes
- **Supervisor** - Gestão de onboarding
- **CS** - Sucesso do Cliente
- **Cliente** - Acesso limitado ao próprio perfil

**Como criar:**

1. No Directus, vá em **Settings** → **Roles & Permissions**
2. Clique em **Create Role**
3. Crie cada role com o nome **exato** (case-sensitive):
   - `Admin`
   - `Gestão`
   - `Comercial`
   - `Supervisor`
   - `CS`
   - `Cliente`

### 3. Criar Usuários no Directus

1. No Directus, vá em **User Directory** → **Users**
2. Clique em **Create Item**
3. Preencha:
   - **Email**: email do usuário (será usado para login)
   - **Password**: senha do usuário
   - **First Name**: Nome do usuário
   - **Last Name**: Sobrenome (opcional)
   - **Role**: Selecione o role criado (Admin, Gestão, etc.)
   - **Status**: `active`

4. Clique em **Save**

### 4. Fazer Login no Sistema

1. Acesse a aplicação: `http://localhost:3000/login` (ou a URL do seu frontend)
2. Use as credenciais criadas no Directus:
   - **Email**: O email cadastrado no Directus
   - **Senha**: A senha definida no Directus

## 🔍 Verificar Roles Existentes

Se você já tem roles no Directus, verifique os nomes:

1. No Directus, vá em **Settings** → **Roles & Permissions**
2. Veja a lista de roles existentes
3. Se os nomes não corresponderem exatamente aos perfis esperados, você pode:
   - **Opção 1**: Renomear os roles no Directus para corresponder
   - **Opção 2**: Ajustar o código para mapear os nomes existentes

## ⚠️ Importante

- Os nomes dos roles são **case-sensitive** (Admin ≠ admin)
- O sistema usa o campo `role.name` do Directus para determinar o perfil
- Se o role não for encontrado ou não corresponder, o usuário será mapeado como **Cliente** (padrão)

## 🚀 Opção Rápida: Script Automatizado

Execute o script PowerShell para criar todos os roles e um usuário Admin automaticamente:

```powershell
# Execute no PowerShell na raiz do projeto
.\criar_usuarios_directus.ps1
```

O script irá:
1. ✅ Criar todos os roles necessários (Admin, Gestão, Comercial, etc.)
2. ✅ Criar um usuário Admin de exemplo: `admin@gruponf.com` / `Admin@123`
3. ✅ Mostrar um resumo do que foi criado

**⚠️ IMPORTANTE**: Altere a senha do usuário Admin após o primeiro login!

## 🛠️ Criar Manualmente via API

Se preferir criar manualmente:

```bash
# 1. Primeiro, crie o role Admin no Directus (via interface ou API)
# 2. Depois, crie o usuário:

curl -X POST http://135.181.144.117:8055/users \
  -H "Authorization: Bearer SEU_TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@exemplo.com",
    "password": "senha123",
    "first_name": "Admin",
    "last_name": "Teste",
    "role": "ID_DO_ROLE_ADMIN",
    "status": "active"
  }'
```

## 📝 Notas

- O token admin está no arquivo `.env` como `VITE_DIRECTUS_TOKEN`
- Você pode usar esse token para criar usuários via API se preferir
- O sistema não cria usuários automaticamente - você precisa criá-los no Directus primeiro

