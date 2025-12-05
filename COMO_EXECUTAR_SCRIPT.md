# Como Executar o Script de Criação de Usuários

## ⚠️ Problema com Token 401

O script está retornando erro 401 (Não Autorizado). Isso significa que o token não tem permissão para criar roles via API.

## ✅ Solução: Criar Manualmente no Directus

Como o token não tem permissão para criar roles, você precisa criar manualmente:

### 1. Acessar o Directus Admin

1. Abra o navegador e acesse: `http://135.181.144.117:8055/admin`
2. Faça login com as credenciais de administrador do Directus

### 2. Criar Roles (Papéis)

1. No Directus, vá em **Settings** → **Roles & Permissions**
2. Clique em **Create Role**
3. Crie cada role com o nome **exato** (case-sensitive):
   - `Admin` - Descrição: "Administrador com acesso total"
   - `Gestão` - Descrição: "Gestão de conteúdo e dashboards"
   - `Comercial` - Descrição: "Gestão de leads e clientes"
   - `Supervisor` - Descrição: "Supervisor de onboarding"
   - `CS` - Descrição: "Sucesso do Cliente"
   - `Cliente` - Descrição: "Cliente com acesso limitado"

### 3. Criar Usuário Admin

1. No Directus, vá em **User Directory** → **Users**
2. Clique em **Create Item**
3. Preencha:
   - **Email**: `admin@grupofn.com`
   - **Password**: `Admin@123` (altere após primeiro login!)
   - **First Name**: `Administrador`
   - **Last Name**: `Sistema`
   - **Role**: Selecione o role `Admin` criado anteriormente
   - **Status**: `active`
4. Clique em **Save**

### 4. Fazer Login no Sistema

1. Acesse a aplicação: `http://localhost:3000/login` (ou a URL do seu frontend)
2. Use as credenciais:
   - **Email**: `admin@grupofn.com`
   - **Senha**: `Admin@123`

## 🔧 Alternativa: Verificar Token

Se você quiser usar o script, verifique se o token no arquivo `.env` tem permissões de administrador:

1. Abra `frontend/.env`
2. Verifique se `VITE_DIRECTUS_TOKEN` está correto
3. O token precisa ter permissões de **Administrator** no Directus

## 📝 Notas

- Roles são **case-sensitive**: `Admin` ≠ `admin`
- O sistema mapeia `role.name` do Directus para o perfil da aplicação
- Se o role não corresponder, o usuário será mapeado como `Cliente` (padrão)

