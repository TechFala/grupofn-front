# Análise das Funcionalidades Admin

## 1. `/admin/questionarios` - ❌ NÃO FUNCIONAL

**Status Atual:**
- A página existe e lista questionários
- **PROBLEMA**: Usa dados **mockados/hardcoded** (linha 20-30 de `QuestionariosListPage.jsx`)
- A página de simulação (`/simulacao`) também usa perguntas **hardcoded** (linha 27-91 de `SimulacaoPage.jsx`)
- **NÃO há integração**: Criar/editar questionários no admin **NÃO altera** a página de simulação

**O que precisa ser feito:**
- Integrar `QuestionariosListPage` com `questionariosService` da API
- Modificar `SimulacaoPage` para buscar perguntas do questionário ativo do Directus
- Conectar o fluxo: Admin cria questionário → Simulação usa esse questionário

**Requisito do Mapa:**
- Adm-18: Criar três tipos de questionários (Simulação para Prospects, Simulação para Clientes, Pesquisa de Satisfação)
- Adm-19: Inserir perguntas nos formatos (Texto longo, Escolha Única, Múltipla Escolha)

## 2. `/admin/planos` - ❌ NÃO FUNCIONAL

**Status Atual:**
- A página existe e lista planos
- **PROBLEMA**: Usa dados **mockados/hardcoded** (linha 19-28 de `PlanosListPage.jsx`)
- A página de simulação usa planos **hardcoded** (linha 138-141 de `SimulacaoPage.jsx`)
- **NÃO há integração**: Criar/editar planos no admin **NÃO altera** os planos sugeridos na simulação

**O que precisa ser feito:**
- Integrar `PlanosListPage` com `planosService` da API
- Modificar `SimulacaoPage` para buscar planos do Directus baseado na pontuação
- Conectar o fluxo: Admin cria planos → Simulação calcula pontuação → Mostra planos sugeridos

**Requisito do Mapa:**
- Adm-20: Criar e editar planos com campos (Nome, Preço, Funcionalidades, Documentos, Tempo de onboarding, Pontuação)

## 3. `/admin/status` - ⚠️ ABSTRATO E CONFUSO

**Status Atual:**
- Página existe para criar "Status Customizados"
- Permite criar status com "finalidade" (prospects, clientes, onboarding)

**Análise Baseada no Mapa de Requisitos:**

**Requisito Adm-22:**
> "Criar status e atribuir suas finalidades (se serão utilizados para prospects, clientes, onboarding, entre outros...)"

**Requisito Adm-23:**
> "Poderá determinar usuários específicos que terão ou não acesso para utilização de determinados status."

**PROBLEMA:**
- O requisito é **muito abstrato** e não especifica:
  - Onde esses status serão usados?
  - Como eles aparecem na interface?
  - Qual a diferença entre um status "customizado" e um status padrão?
  - Por que precisa de permissões por usuário para status?

**Análise do Mapa Mental:**
- O mapa mental menciona "status" em vários contextos:
  - Status de clientes (ativo/inativo)
  - Status de simulação
  - Status de links de upload
  - Status de documentos
- Mas **NÃO menciona** "status customizados" como uma funcionalidade separada

**CONCLUSÃO:**
A funcionalidade de "Status Customizados" parece ser uma **sobre-engenharia** ou uma implementação prematura. Os status mencionados no mapa mental são:
- Status de clientes (ativo/inativo) - já existe
- Status de simulação - já existe
- Status de documentos (aprovado/reprovado) - já existe

**RECOMENDAÇÃO:**
1. **Remover** a página `/admin/status` por enquanto
2. Se no futuro precisar de status customizados, implementar quando houver um caso de uso claro
3. Focar nas funcionalidades que realmente impactam o usuário (questionários e planos)

