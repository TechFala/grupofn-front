# 📝 Como Popular Dados Fictícios no Directus

Este guia explica como usar o script `popular_dados_ficticios.ps1` para popular o Directus com dados fictícios de FAQs, Artigos, Vídeos e Questionários.

## 📋 Pré-requisitos

1. **PowerShell** instalado (já vem com Windows)
2. **Token de autenticação do Directus** (token de admin)
3. **URL do Directus** configurada (padrão: `http://135.181.144.117:8055`)

## 🚀 Como Executar

### 1. Obter o Token do Directus

1. Acesse o Directus: `http://135.181.144.117:8055`
2. Faça login com uma conta de administrador
3. Vá em **Settings** → **Access Tokens**
4. Crie um novo token ou copie um token existente
5. Anote o token (você precisará dele)

### 2. Executar o Script

Abra o PowerShell na raiz do projeto e execute:

```powershell
.\popular_dados_ficticios.ps1 -DIRECTUS_TOKEN "seu-token-aqui"
```

**Exemplo:**
```powershell
.\popular_dados_ficticios.ps1 -DIRECTUS_TOKEN "abc123xyz789"
```

### 3. Personalizar a URL do Directus (Opcional)

Se o Directus estiver em outra URL, você pode especificar:

```powershell
.\popular_dados_ficticios.ps1 -DIRECTUS_URL "http://localhost:8055" -DIRECTUS_TOKEN "seu-token-aqui"
```

## 📦 O que o Script Cria

### ✅ Vídeos (5 vídeos)
- Introdução ao Sistema Contábil FN
- Como Emitir Notas Fiscais
- Gestão de Folha de Pagamento
- Relatórios Financeiros Avançados (exclusivo cliente)
- Otimização Tributária para Empresas (exclusivo cliente)

### ✅ FAQs (8 perguntas frequentes)
- Como acessar minha conta
- Como emitir nota fiscal
- Esqueci minha senha
- Como visualizar relatórios
- Como atualizar dados cadastrais
- Sistema funciona em mobile?
- Como entrar em contato
- Como fazer upload de documentos

### ✅ Artigos (5 artigos)
- 5 Dicas Essenciais para Gestão Financeira Empresarial
- Entenda o Novo eSocial: Guia Completo 2025
- Como Escolher o Melhor Regime Tributário
- BPO Financeiro: Quando Terceirizar Faz Sentido
- Guia Completo de Onboarding para Novos Clientes (exclusivo cliente)

### ✅ Questionário de Simulação
- Questionário completo com 7 perguntas
- Opções de resposta para perguntas de escolha única
- Configurado para tipo "simulacao_prospect"

## ⚠️ Importante

- **Todos os conteúdos criados são editáveis** através do sistema de gestão do Directus
- O script pode ser executado múltiplas vezes (ele tentará criar os itens novamente)
- Se um item já existir, o script mostrará um aviso mas continuará
- **Disclaimers** foram adicionados nas páginas públicas informando que o conteúdo é editável

## 🔍 Verificar os Dados Criados

Após executar o script, você pode verificar os dados criados no Directus:

1. Acesse o Directus
2. Navegue até as coleções:
   - `videos`
   - `perguntas_frequentes`
   - `artigos`
   - `questionarios`
   - `perguntas`
   - `opcoes_resposta`

## 📝 Disclaimers Adicionados

Os seguintes disclaimers foram adicionados nas páginas:

- **Página de Vídeo**: Informa que o conteúdo é editável
- **Página de Artigo**: Informa que o conteúdo é editável
- **Página de Simulação**: Informa que o formulário é editável
- **Página de Treinamentos**: Informa que todo o conteúdo é editável

Todos os disclaimers aparecem em itálico com um ícone 📝 e uma borda azul à esquerda.

## 🐛 Solução de Problemas

### Erro: "DIRECTUS_TOKEN é obrigatório"
- Certifique-se de passar o token como parâmetro: `-DIRECTUS_TOKEN "seu-token"`

### Erro: "Erro de conexão"
- Verifique se o Directus está rodando
- Verifique se a URL está correta
- Verifique se há problemas de firewall/CORS

### Erro: "401 Unauthorized"
- O token pode estar expirado ou inválido
- Gere um novo token no Directus
- Certifique-se de que o token tem permissões de admin

### Erro: "Collection não encontrada"
- Certifique-se de que as coleções existem no Directus
- Verifique se os nomes das coleções estão corretos:
  - `videos`
  - `perguntas_frequentes`
  - `artigos`
  - `questionarios`
  - `perguntas`
  - `opcoes_resposta`

## 📞 Suporte

Se encontrar problemas, verifique:
1. Os logs do script (mensagens de erro em vermelho/amarelo)
2. O console do Directus
3. A documentação do Directus

