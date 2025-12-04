# Como Executar o Script create_sobre_nos_collection.ps1

## ⚠️ **PRÉ-REQUISITOS:**

1. **Directus deve estar rodando** em `http://localhost:8055`
2. **Você precisa de um token de admin** do Directus

## 📋 **PASSO A PASSO:**

### 1. Obter Token de Admin do Directus

1. Acesse o Directus Admin: `http://localhost:8055`
2. Faça login com uma conta de administrador
3. Vá em **Settings > Access Tokens**
4. Crie um novo token ou use um existente
5. Copie o token

### 2. Editar o Script

Abra o arquivo `create_sobre_nos_collection.ps1` e substitua:

```powershell
$ADMIN_TOKEN = "SEU_TOKEN_ADMIN_AQUI"
```

Por:

```powershell
$ADMIN_TOKEN = "SEU_TOKEN_AQUI"  # Cole o token que você copiou
```

### 3. Executar o Script

No PowerShell, navegue até o diretório do projeto e execute:

```powershell
cd "C:\Users\xpto\Documents\PROJETO CONTABILIDADE FN"
.\create_sobre_nos_collection.ps1
```

## 🔄 **ALTERNATIVA: Criar Manualmente no Directus**

Se preferir criar manualmente:

1. Acesse o Directus Admin
2. Vá em **Settings > Data Model**
3. Clique em **Create Collection**
4. Configure:
   - **Collection Name**: `sobre_nos`
   - **Type**: **Singleton**
5. Adicione os campos conforme listado no script

## ✅ **VERIFICAÇÃO:**

Após executar o script, verifique:

1. Acesse o Directus Admin
2. Vá em **Content > Sobre Nós** (deve aparecer como singleton)
3. Verifique se todos os campos foram criados

## 📝 **CAMPOS QUE DEVEM SER CRIADOS:**

- `id` (integer, PK, auto-increment)
- `titulo_secao` (string)
- `subtitulo_secao` (text)
- `etapa_1_titulo` (string)
- `etapa_1_texto` (text - HTML)
- `etapa_2_titulo` (string)
- `etapa_2_texto` (text - HTML)
- `etapa_3_titulo` (string)
- `etapa_3_texto` (text - HTML)
- `ceo_nome` (string)
- `ceo_cargo` (string)
- `ceo_instagram` (string)
- `ceo_foto` (UUID - relação com directus_files)

