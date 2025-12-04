# 🎯 Funcionalidades Implementáveis com Directus

## 🔐 Autenticação e Gestão de Usuários

### ✅ Collections: `directus_users`, `directus_roles`, `directus_permissions`

- 🔑 **Login e autenticação** (GU-4) - Sistema nativo do Directus
- 🔐 **Verificação em duas etapas** (GU-5, GS-0) - Suportado pelo Directus
- 📧 **Recuperação de senha por e-mail** (GU-2) - Funcionalidade nativa
- 🔗 **Envio de link para definir senha** (GU-1) - Sistema de convites do Directus
- 👤 **Visualização e edição de perfil** (GU-3) - Interface do Directus
- 👥 **Cadastro e gestão de usuários** (Adm-5, Adm-6, Adm-7) - Collection `directus_users`
- 🎭 **Gestão de permissões por perfil** (Adm-1) - Sistema de roles e permissions

## 👔 Gestão de Clientes

### ✅ Collections: `clientes`, `empresas`, `clientes_empresas`

- 📋 **Lista de clientes** (Adm-8) - Collection `clientes`
- ➕ **Cadastro de clientes** (Adm-9) - CRUD em `clientes`
- 🔍 **Filtros de clientes** (Adm-10) - Queries do Directus
- 🏢 **Vinculação de CNPJs ao cliente** (Adm-9) - Relação M2M via `clientes_empresas`
- 📊 **Histórico de simulações por empresa** (Adm-8) - Relação com `simulacoes`
- 🏷️ **Tipos de contrato** (Adm-8, Adm-9) - Campo em `clientes` ou `empresas`
- ⚠️ **Marcação de exceções** (Adm-9) - Campo booleano em `clientes` ou `empresas`

## 🎯 Gestão de Prospects (Leads)

### ✅ Collections: `leads`, `simulacoes`

- 📋 **Lista de prospects** (Adm-14) - Collection `leads`
- ➕ **Cadastro de prospects** (Adm-15) - CRUD em `leads`
- 🔍 **Filtros de prospects** (Adm-16) - Queries do Directus
- 📊 **Histórico de simulações** (Adm-17) - Relação com `simulacoes`
- 📞 **Dados de contato** (Adm-14, Adm-15) - Campos em `leads`

## 🏢 Gestão de Empresas

### ✅ Collections: `empresas`, `excecoes_cnae`, `excecoes_cnpj`

- 📋 **Lista de empresas** (Adm-11) - Collection `empresas`
- 🔍 **Filtros por CNAE, UF, Regime Tributário** (Adm-13) - Queries do Directus
- ⚠️ **Marcação de exceções em massa** (Adm-12) - Bulk update em `empresas`
- 🚫 **Gestão de exceções por CNAE** - Collection `excecoes_cnae`
- 🚫 **Gestão de exceções por CNPJ** - Collection `excecoes_cnpj`
- 📊 **Integração com Domínio** (Adm-11) - Via plugin/API

## 📝 Questionários e Simulações

### ✅ Collections: `questionarios`, `perguntas`, `opcoes_resposta`, `simulacoes`, `respostas`

- 📋 **Criação de questionários** (Adm-18) - Collection `questionarios`
- ❓ **Cadastro de perguntas** (Adm-19) - Collection `perguntas`
- 🔢 **Tipos de pergunta** (Adm-19) - Campo `tipo` em `perguntas`
- ⚖️ **Sistema de pesos** (Adm-19) - Campo `peso` em `perguntas` ou `opcoes_resposta`
- 📊 **Registro de simulações** (GU-7, GU-8, GU-9) - Collection `simulacoes`
- ✍️ **Registro de respostas** - Collection `respostas`
- 🎯 **Tipos de questionário** (Adm-18) - Campo `tipo` em `questionarios`
  - Simulação para Prospects
  - Simulação para Clientes
  - Pesquisa de Satisfação

## 💼 Planos e Produtos

### ✅ Collections: `planos`, `planos_funcionalidades`, `planos_documentos`

- 📋 **Cadastro de planos** (Adm-20) - Collection `planos`
- 💰 **Definição de preços** (Adm-20) - Campo em `planos`
- ✨ **Funcionalidades do plano** (Adm-20) - Collection `planos_funcionalidades`
- 📄 **Documentos necessários** (Adm-20) - Collection `planos_documentos`
- ⏱️ **Tempo estimado de onboarding** (Adm-20) - Campo em `planos`
- 🎯 **Pontuação para recomendação** (Adm-20) - Campo em `planos`
- ✏️ **Edição de planos** (GS-6) - Update em `planos`

## 📊 Dashboard e Indicadores

### ✅ Collections: `simulacoes`, `clientes`, `empresas`, `leads`

- 📈 **Dashboard Admin** (Adm-2) - Agregações do Directus
- 📊 **Quantidade de simulações** (Adm-2) - Count em `simulacoes`
- 👥 **Quantidade de clientes por tipo** (Adm-2) - Count em `clientes`
- 🔍 **Filtros de dashboard** (Adm-3, Adm-4) - Queries com filtros
- 📊 **Dashboard Comercial** (CM-3) - Agregações personalizadas
- 📊 **Dashboard CS** (CS-2) - Agregações de satisfação
- 📊 **Dashboard Supervisor** (SD-2) - Indicadores de onboarding

## 🎓 Treinamentos

### ✅ Collections: `videos`, `artigos`, `faqs`, `comentarios_videos`

- 🎥 **Upload de vídeos** (GS-11) - Collection `videos` + Directus Files
- 📝 **Descrição de vídeos** (GS-13) - Campo em `videos`
- 🔢 **Sequência de vídeos** (GS-11) - Campo `ordem` em `videos`
- 🔒 **Controle de visibilidade** (GS-12) - Campo `visibilidade` em `videos`
- 📚 **Módulos de treinamento** - Campo `modulo` em `videos`
- 📄 **Cadastro de artigos** (GS-15, GS-16) - Collection `artigos`
- 🔒 **Visibilidade de artigos** (GS-15) - Campo em `artigos`
- ❓ **Perguntas Frequentes** (GS-14) - Collection `faqs`
- ⏱️ **Minutagem em FAQs** (GS-14) - Campos `video_id` e `timestamp` em `faqs`
- 💬 **Comentários em vídeos** (CL-9) - Collection `comentarios_videos`
- ✅ **Moderação de comentários** (GS-18) - Campo `aprovado` em `comentarios_videos`
- 👁️ **Visualização de vídeos** (CL-8, CL-11, CL-12) - Interface frontend

## 🎨 Banners e Slides

### ✅ Collections: `banners`

- 🖼️ **Gestão de slides/posters** (GS-17) - Collection `banners`
- 🖼️ **Upload de imagens** (GS-17) - Directus Files
- ✏️ **Textos e formatação** (GS-17) - Campos em `banners`
- 🔗 **Links nos slides** (GS-17) - Campo `link` em `banners`
- 📅 **Período de exibição** (GS-17) - Campos `data_inicio` e `data_fim` em `banners`
- 🎯 **Posicionamento** (GS-17) - Campo `posicao` em `banners`

## 📢 Notificações

### ✅ Collections: `notificacoes`, `notificacoes_usuarios`

- 📝 **Criação de notificações** (GS-7) - Collection `notificacoes`
- 🎯 **Segmentação de envio** (GS-7) - Filtros em `notificacoes`
  - Todos os clientes
  - Por CNAE
  - Por Regime Tributário
- 📅 **Agendamento de envio** (GS-8) - Campo `data_envio` em `notificacoes`
- 📊 **Lista de notificações** (GS-9) - Query em `notificacoes`
- 📧 **Envio multi-canal** (GS-10) - Via webhooks/flows
  - Sistema
  - E-mail
  - WhatsApp
- 🔔 **Notificações para clientes** (CL-6) - Relação M2M via `notificacoes_usuarios`

## 🚀 Onboarding

### ✅ Collections: `onboarding`, `onboarding_etapas`, `onboarding_docs`, `upload_tokens`

- 📋 **Gestão de onboarding** (SD-1) - Collection `onboarding`
- 📊 **Etapas do onboarding** (SD-5) - Collection `onboarding_etapas`
- ✅ **Finalização de onboarding** (SD-5) - Campo `status` em `onboarding`
- 📄 **Documentos de onboarding** (SD-7) - Collection `onboarding_docs`
- ✅ **Aprovação de documentos** (SD-7) - Campo `aprovado` em `onboarding_docs`
- 🔗 **Geração de links** (SD-9, SD-13) - Collection `upload_tokens`
- 📋 **Lista de links** (SD-10) - Query em `upload_tokens`
- ✏️ **Edição de links ativos** (SD-11) - Update em `upload_tokens`
- 🔒 **Status de links** (SD-12, SD-14) - Campo `ativo` em `upload_tokens`
- 📤 **Upload de documentos** (CL-4, CL-16) - Via upload_tokens
- 📊 **Barra de progresso** (CL-2, CL-3) - Cálculo baseado em `onboarding_docs`
- 🎯 **Marcos de entrega** (SD-6) - Campos em `onboarding_etapas`

## 👤 Atribuições e Responsabilidades

### ✅ Collections: `clientes`, `leads`, `empresas`, `onboarding`

- 👔 **Atribuir comercial a prospects** (CM-2) - Campo `comercial_id` em `leads`
- 👔 **Atribuir comercial a clientes** (CM-2) - Campo `comercial_id` em `clientes`
- 🎯 **Atribuir CS a empresas** (SD-8) - Campo `cs_id` em `empresas` ou `onboarding`
- 📊 **Carteira por comercial** (CM-2) - Queries filtradas
- 📊 **Prospects sem comercial** (CM-5) - Query com filtro NULL

## 📋 Auditoria e Logs

### ✅ Collections: `directus_revisions`, `directus_activity`

- 📊 **Auditoria de planos** (Adm-21) - Collection `directus_revisions`
- 👤 **Usuário que alterou** (Adm-21) - Campo em `directus_activity`
- 📅 **Data de alteração** (Adm-21) - Campo em `directus_activity`
- 📝 **Campo editado** (Adm-21) - Dados em `directus_revisions`

## 🏷️ Status e Configurações

### ✅ Collections: `status`, `finalidades`, `status_finalidades`

- 📋 **Cadastro de status** (Adm-22) - Collection `status`
- 🎯 **Finalidades de status** (Adm-22) - Collection `finalidades`
- 🔗 **Relação status-finalidades** - Collection `status_finalidades`
- 👥 **Permissões por status** (Adm-23) - Relação com `directus_users`

## 🛍️ Serviços

### ✅ Collections: `servicos`, `depoimentos`

- 📋 **Cadastro de serviços** (SD-15) - Collection `servicos`
- ⭐ **Serviços em destaque** (SD-15, CL-14) - Campo `destaque` em `servicos`
- 💬 **Depoimentos de clientes** (SD-17) - Collection `depoimentos`

## 📊 Pesquisas de Satisfação

### ✅ Collections: `questionarios`, `respostas`, `simulacoes`

- 📝 **Criação de pesquisas** (CS-7) - Collection `questionarios` (tipo: satisfação)
- 📤 **Envio de pesquisas** (CS-7) - Via notificações
- 📊 **Resultados de pesquisas** (CS-2) - Agregações em `respostas`
- 🎯 **Pesquisas por momento** (CS-7) - Campo `momento` em `questionarios`

## 📁 Gestão de Documentos

### ✅ Collections: `directus_files`, `directus_folders`, `onboarding_docs`, `regras_documentos`

- 📤 **Upload de arquivos** - Sistema nativo do Directus
- 📁 **Organização em pastas** - Collection `directus_folders`
- 📋 **Documentos de onboarding** - Collection `onboarding_docs`
- 📜 **Regras de documentos** - Collection `regras_documentos`
- ✅ **Aprovação de documentos** - Campo `aprovado` em `onboarding_docs`

## 🔗 Integrações Externas

### ✅ Via Webhooks, Flows e APIs

- 🔌 **Integração com 4C** (CM-1, CM-7, CM-9) - Via webhooks do Directus
- 📊 **Power BI Dashboards** (GS-2, CL-19) - Embed via iframe
- 💬 **WhatsApp** (GU-10, CL-7) - Via API externa + flows
- 🏢 **Plataforma Domínio** (Adm-11) - Via plugin/API
- 🔗 **Portal do Cliente** (CL-21) - Links externos
- 🔗 **Sieg** (CL-21) - Links externos
- 🔗 **Unicont** (CL-21) - Links externos

## ⚙️ Funcionalidades do Sistema

### ✅ Collections e Features Nativas do Directus

- 💾 **Confirmação de ações** (GU-14) - Implementação frontend
- 🔍 **Busca e filtros** (Adm-1) - Sistema de queries do Directus
- 📄 **Paginação** - Nativo do Directus
- 📊 **Exportação de dados** (CS-5) - Export para .xlsx via API
- 🔄 **Bulk operations** (Adm-12) - Operações em massa do Directus
- 🌐 **Multi-idioma** - Sistema de translations do Directus (se necessário)

---

## 📊 Resumo por Collection

| Collection | Funcionalidades Principais |
|------------|---------------------------|
| `directus_users` | Autenticação, perfis, permissões |
| `directus_roles` | Gestão de papéis (Admin, GS, CM, SD, CS, CL) |
| `clientes` | Cadastro e gestão de clientes |
| `empresas` | CNPJs, dados fiscais, integração Domínio |
| `leads` | Prospects, simulações iniciais |
| `questionarios` | Simulações e pesquisas de satisfação |
| `perguntas` | Perguntas dos questionários |
| `simulacoes` | Histórico de simulações |
| `planos` | Produtos e serviços oferecidos |
| `videos` | Treinamentos em vídeo |
| `artigos` | Conteúdo educacional |
| `faqs` | Perguntas frequentes |
| `banners` | Slides e comunicação visual |
| `notificacoes` | Comunicação com usuários |
| `onboarding` | Processo de implantação |
| `onboarding_docs` | Documentos do onboarding |
| `upload_tokens` | Links para upload de documentos |
| `status` | Estados do sistema |
| `servicos` | Catálogo de serviços |
| `depoimentos` | Prova social |

---

**Total estimado: 100+ funcionalidades implementáveis** usando as collections do Directus! 🎉
