# 📋 RECURSOS COMPLETOS QUE DEVERIAM EXISTIR - Análise Detalhada

**Data:** 2025-01-27  
**Baseado em:** Mapa de Requisitos v5.0 (720 linhas)

---

## 🎯 RESUMO EXECUTIVO

### ✅ Telas Criadas: ~107 arquivos
### ❌ Funcionalidades Implementadas: ~15% (apenas estrutura)
### ❌ Dados Reais: ~5% (apenas ClientesListPage)
### ❌ Funcionalidades Completas: ~0%

**O programa está vazio porque:**
- Telas existem mas não têm funcionalidade real
- Dados são simulados (setTimeout)
- Filtros não funcionam
- Formulários não salvam
- Nenhuma integração real com Directus (exceto 1 tela)

---

## 📊 ANÁLISE COMPLETA POR PERFIL

---

## 1. GU - GERAL USERS (Todos os Usuários)

### ✅ Telas Criadas
- ✅ LoginPage.jsx
- ✅ RecuperarSenhaPage.jsx
- ✅ RedefinirSenhaPage.jsx
- ✅ PrimeiroAcessoPage.jsx
- ✅ VerificacaoDuasEtapasPage.jsx
- ✅ PerfilUsuarioPage.jsx (Shared)

### ❌ Funcionalidades Faltantes

#### GU-1: Receber link por e-mail para definir senha
- ❌ **FALTA:** Integração com Directus para envio de link
- ❌ **FALTA:** Validação de token no PrimeiroAcessoPage
- ❌ **FALTA:** Processo completo de definição de senha

#### GU-2: Recuperar senha usando e-mail
- ❌ **FALTA:** Integração com Directus para recuperação
- ❌ **FALTA:** Envio real de e-mail
- ❌ **FALTA:** Validação de token

#### GU-3: Visualizar e editar próprio perfil
- ✅ Tela existe: PerfilUsuarioPage.jsx
- ❌ **FALTA:** Carregar dados reais do usuário
- ❌ **FALTA:** Salvar alterações
- ❌ **FALTA:** Upload de foto/avatar
- ❌ **FALTA:** Alteração de senha

#### GU-4: Acessar sistema com login e senha
- ✅ Tela existe: LoginPage.jsx
- ⚠️ **PARCIAL:** Login mockado funciona, mas não conecta com Directus real
- ❌ **FALTA:** Integração real com Directus auth
- ❌ **FALTA:** Refresh token
- ❌ **FALTA:** Sessão persistente

#### GU-5: Escolher verificação em duas etapas
- ✅ Tela existe: VerificacaoDuasEtapasPage.jsx
- ❌ **FALTA:** Integração com Directus 2FA
- ❌ **FALTA:** Opção no perfil para ativar/desativar
- ❌ **FALTA:** Geração e validação de código

#### GU-6: Apresentação institucional
- ✅ Tela existe: HomePage.jsx
- ❌ **FALTA:** Carregar banners reais do Directus
- ❌ **FALTA:** Vídeo institucional
- ❌ **FALTA:** Imagens dinâmicas

#### GU-7: Simulação de planos
- ✅ Tela existe: SimulacaoPage.jsx
- ❌ **FALTA:** Carregar questionário real do Directus
- ❌ **FALTA:** Salvar respostas
- ❌ **FALTA:** Cálculo de pontuação
- ❌ **FALTA:** Validação de restrições CNAE/CNPJ

#### GU-8 e GU-9: Resultado da simulação
- ✅ Tela existe: ResultadoSimulacaoPage.jsx
- ❌ **FALTA:** Buscar planos sugeridos do Directus
- ❌ **FALTA:** Ocultar valores (mostrar apenas "a partir de...")
- ❌ **FALTA:** Formulário de contato funcional
- ❌ **FALTA:** Envio de dados para Directus

#### GU-10: Contato via WhatsApp
- ✅ Tela existe: ContatoPage.jsx
- ❌ **FALTA:** Integração real com WhatsApp
- ❌ **FALTA:** Link funcional de WhatsApp

#### GU-11: Treinamentos (vídeos, artigos, FAQs)
- ✅ Telas existem: TreinamentosPublicPage.jsx, VideoPublicPage.jsx, ArtigoPublicPage.jsx
- ❌ **FALTA:** Carregar vídeos reais do Directus
- ❌ **FALTA:** Carregar artigos reais
- ❌ **FALTA:** Carregar FAQs reais
- ❌ **FALTA:** Filtros funcionais
- ❌ **FALTA:** Player de vídeo funcional
- ❌ **FALTA:** Comentários aprovados

#### GU-12: Checklist de Onboarding Antecipado
- ✅ Tela existe: ChecklistOnboardingPage.jsx
- ❌ **FALTA:** Carregar checklist do Directus
- ❌ **FALTA:** Lista de documentos dinâmica
- ❌ **FALTA:** Informações do processo

#### GU-13: Nossos Serviços
- ✅ Tela existe: ServicosPage.jsx
- ❌ **FALTA:** Carregar serviços reais do Directus
- ❌ **FALTA:** Serviços em destaque
- ❌ **FALTA:** Slides/posters dinâmicos
- ❌ **FALTA:** Depoimentos reais
- ❌ **FALTA:** Links para sistemas externos funcionais

#### GU-14: Modal de confirmação Salvar/Cancelar
- ✅ Componente existe: ConfirmModal.jsx
- ❌ **FALTA:** Integrar em todos os formulários
- ❌ **FALTA:** Validação antes de salvar
- ❌ **FALTA:** Mensagem de confirmação personalizada

---

## 2. ADM - ADMINISTRADOR

### ✅ Telas Criadas (20 telas)
- DashboardPage.jsx
- UsuariosListPage.jsx, UsuarioFormPage.jsx
- ClientesListPage.jsx, ClienteFormPage.jsx, ClienteDetalhesPage.jsx
- ProspectsListPage.jsx, ProspectFormPage.jsx
- EmpresasListPage.jsx
- QuestionariosListPage.jsx, QuestionarioFormPage.jsx, QuestionarioDetalhesPage.jsx, PerguntaFormPage.jsx
- PlanosListPage.jsx, PlanoFormPage.jsx, PlanoDetalhesPage.jsx
- AuditoriaPage.jsx, AuditoriaDetalhesPage.jsx
- StatusCustomizadosListPage.jsx, StatusCustomizadoFormPage.jsx

### ❌ Funcionalidades Faltantes (Detalhadas)

#### Adm-1: Menu e Navegação
- ✅ Menu existe
- ❌ **FALTA:** Busca funcional em todas as listagens
- ❌ **FALTA:** Filtros funcionais em todas as listagens

#### Adm-2: Dashboard com Métricas
- ✅ Tela existe: DashboardPage.jsx
- ❌ **FALTA:** Buscar métricas reais do Directus:
  - Quantidade de simulações por prospects
  - Quantidade de simulações por clientes (Digital, Premium, Standard)
  - Quantidade de clientes por tipo de contrato
- ❌ **FALTA:** Gráficos/visualizações (charts)
- ❌ **FALTA:** Cards clicáveis que redirecionam para listagens
- ❌ **FALTA:** Filtro por tempo (padrão: mês vigente)

#### Adm-3: Filtros do Dashboard
- ✅ Campos de filtro existem na UI
- ❌ **FALTA:** Filtro por CNAE funcional
- ❌ **FALTA:** Filtro por Segmentação funcional
- ❌ **FALTA:** Filtro por Honorário (faixa de valores) funcional
- ❌ **FALTA:** Filtro por Regime Tributário funcional
- ❌ **FALTA:** Aplicar filtros nas métricas

#### Adm-4: Filtro por Tempo
- ✅ Campo existe na UI
- ❌ **FALTA:** Aplicar filtro de tempo nas métricas
- ❌ **FALTA:** Opções: Mês atual, Semana, Ano, Personalizado

#### Adm-5: Lista de Usuários
- ✅ Tela existe: UsuariosListPage.jsx
- ❌ **FALTA:** Carregar usuários reais do Directus
- ❌ **FALTA:** Colunas: Nome, Setor, E-mail, Permissões, Status
- ❌ **FALTA:** Padrão: apenas usuários ativos
- ❌ **FALTA:** Busca funcional
- ❌ **FALTA:** Paginação

#### Adm-6: Filtros de Usuários
- ✅ Campos de filtro existem
- ❌ **FALTA:** Filtro por Setor funcional
- ❌ **FALTA:** Filtro por Status funcional
- ❌ **FALTA:** Filtro por Permissões funcional

#### Adm-7: Cadastro de Usuários
- ✅ Tela existe: UsuarioFormPage.jsx
- ❌ **FALTA:** Campo Setor (lista suspensa com setores do Grupo FN)
- ❌ **FALTA:** Campo Permissões (seleção múltipla)
- ❌ **FALTA:** Validação de e-mail
- ❌ **FALTA:** Salvar no Directus
- ❌ **FALTA:** Envio de link para definir senha

#### Adm-8: Lista de Clientes
- ✅ Tela existe: ClientesListPage.jsx
- ✅ **PARCIAL:** Já conectado com API (única tela funcional!)
- ❌ **FALTA:** Colunas completas: CNPJs vinculados, Simulação
- ❌ **FALTA:** Padrão: apenas clientes ativos
- ❌ **FALTA:** Ver histórico de simulações por empresa

#### Adm-9: Cadastro de Clientes
- ✅ Tela existe: ClienteFormPage.jsx
- ❌ **FALTA:** Campo CPF
- ❌ **FALTA:** CNPJs (lista suspensa com pesquisa)
- ❌ **FALTA:** Selecionar se CNPJ será exceção
- ❌ **FALTA:** Selecionar tipo de contrato
- ❌ **FALTA:** Salvar no Directus
- ❌ **FALTA:** Validação de e-mail

#### Adm-10: Filtros de Clientes
- ✅ Tela existe: ClientesListPage.jsx
- ✅ **PARCIAL:** Alguns filtros funcionam
- ❌ **FALTA:** Filtro por Resultado de Simulação funcional
- ❌ **FALTA:** Filtro por Status de Simulação funcional
- ❌ **FALTA:** Filtro por Exceção funcional

#### Adm-11: Lista de Empresas
- ✅ Tela existe: EmpresasListPage.jsx
- ❌ **FALTA:** Carregar empresas reais do Directus
- ❌ **FALTA:** Integração com Domínio (se necessário)
- ❌ **FALTA:** Busca funcional
- ❌ **FALTA:** Paginação

#### Adm-12: Marcar Empresas em Massa
- ✅ Tela existe: EmpresasListPage.jsx
- ❌ **FALTA:** Checkbox de seleção múltipla
- ❌ **FALTA:** Botão "Marcar como Exceção" em massa
- ❌ **FALTA:** Confirmação de ação em massa
- ❌ **FALTA:** Atualização em lote no Directus

#### Adm-13: Filtros de Empresas
- ✅ Campos de filtro existem
- ❌ **FALTA:** Filtro por CNAE funcional
- ❌ **FALTA:** Filtro por UF funcional
- ❌ **FALTA:** Filtro por Regime Tributário funcional
- ❌ **FALTA:** Filtro por Exceção (CNAE ou CNPJ) funcional

#### Adm-14: Lista de Prospects
- ✅ Tela existe: ProspectsListPage.jsx
- ❌ **FALTA:** Carregar prospects reais do Directus
- ❌ **FALTA:** Colunas: Nome, E-mail, Telefone, Endereço, Simulação
- ❌ **FALTA:** Busca funcional
- ❌ **FALTA:** Paginação

#### Adm-15: Cadastro de Prospects
- ✅ Tela existe: ProspectFormPage.jsx
- ❌ **FALTA:** Campo CPF
- ❌ **FALTA:** Campo Simulação (preencher simulação)
- ❌ **FALTA:** Salvar no Directus
- ❌ **FALTA:** Validação de e-mail

#### Adm-16: Filtros de Prospects
- ✅ Campos de filtro existem
- ❌ **FALTA:** Filtro por Resultado de Simulação funcional
- ❌ **FALTA:** Filtro por Status de Simulação funcional
- ❌ **FALTA:** Filtro por UF funcional

#### Adm-17: Histórico de Simulações
- ✅ Tela existe: ClienteDetalhesPage.jsx, ProspectDetalhesPage.jsx
- ❌ **FALTA:** Carregar histórico real do Directus
- ❌ **FALTA:** Exibir simulações por empresa
- ❌ **FALTA:** Detalhes de cada simulação

#### Adm-18: Criar Questionários
- ✅ Tela existe: QuestionarioFormPage.jsx
- ❌ **FALTA:** Campo Tipo (Simulação Prospects, Simulação Clientes, Pesquisa Satisfação)
- ❌ **FALTA:** Salvar no Directus
- ❌ **FALTA:** Validações

#### Adm-19: Inserir Perguntas
- ✅ Tela existe: PerguntaFormPage.jsx
- ❌ **FALTA:** Campo Tipo (Texto longo, Escolha Única texto, Escolha Única número, Múltipla Escolha)
- ❌ **FALTA:** Campo PESO para pergunta
- ❌ **FALTA:** Campo PESO para cada opção de resposta
- ❌ **FALTA:** Interface para adicionar opções de resposta
- ❌ **FALTA:** Salvar no Directus

#### Adm-20: Criar e Editar Planos
- ✅ Tela existe: PlanoFormPage.jsx
- ❌ **FALTA:** Campo Preço
- ❌ **FALTA:** Campo Funcionalidades (separadas por vírgula ou ponto e vírgula)
- ❌ **FALTA:** Campo Documentos necessários (separados por vírgula ou ponto e vírgula)
- ❌ **FALTA:** Campo Tempo estimado de onboarding
- ❌ **FALTA:** Campo Pontuação (quantos pontos para oferecer plano)
- ❌ **FALTA:** Salvar no Directus

#### Adm-21: Relatório de Auditoria
- ✅ Tela existe: AuditoriaPage.jsx, AuditoriaDetalhesPage.jsx
- ❌ **FALTA:** Carregar auditoria real do Directus
- ❌ **FALTA:** Filtrar por período de tempo
- ❌ **FALTA:** Colunas: Usuário que alterou, Data de alteração, Campo editado
- ❌ **FALTA:** Detalhes de cada alteração

#### Adm-22: Cadastro de Status
- ✅ Tela existe: StatusCustomizadoFormPage.jsx
- ❌ **FALTA:** Campo Finalidades (prospects, clientes, onboarding, etc.)
- ❌ **FALTA:** Seleção múltipla de finalidades
- ❌ **FALTA:** Salvar no Directus

#### Adm-23: Permissões de Status por Usuário
- ✅ Tela existe: StatusCustomizadoFormPage.jsx
- ❌ **FALTA:** Seleção de usuários com acesso ao status
- ❌ **FALTA:** Lista de usuários permitidos
- ❌ **FALTA:** Lista de usuários bloqueados
- ❌ **FALTA:** Interface para gerenciar permissões

---

## 3. GS - GESTÃO

### ✅ Telas Criadas (19 telas)
- DashboardGestaoPage.jsx
- ProspectsListPage.jsx, ClientesListPage.jsx, EmpresasListPage.jsx
- PlanosListPage.jsx, PlanosEdicaoPage.jsx
- NotificacoesListPage.jsx, NotificacaoFormPage.jsx, RelatorioNotificacoesPage.jsx
- TreinamentosGestaoPage.jsx
- VideosListPage.jsx, VideoFormPage.jsx
- ArtigosListPage.jsx, ArtigoFormPage.jsx
- FAQsListPage.jsx, FAQFormPage.jsx
- SlidesListPage.jsx, SlideFormPage.jsx
- ComentariosGestaoPage.jsx

### ❌ Funcionalidades Faltantes (Detalhadas)

#### GS-0: Verificação Duas Etapas Obrigatória
- ❌ **FALTA:** Forçar 2FA no login para perfil Gestão
- ❌ **FALTA:** Validação no backend

#### GS-1: Acesso às Telas
- ✅ Menu existe
- ❌ **FALTA:** Busca funcional em todas as listagens
- ❌ **FALTA:** Filtros funcionais em todas as listagens

#### GS-2: Dashboard PowerBI
- ✅ Tela existe: DashboardGestaoPage.jsx
- ❌ **FALTA:** URL real do PowerBI
- ❌ **FALTA:** Iframe com PowerBI
- ❌ **FALTA:** Autenticação PowerBI
- ❌ **FALTA:** Filtros dinâmicos para PowerBI

#### GS-3, GS-4, GS-5: Listas (Prospects, Clientes, Empresas)
- ✅ Telas existem
- ❌ **FALTA:** Mesmas funcionalidades de Adm-14, Adm-15, Adm-16, Adm-17, Adm-8, Adm-9, Adm-10, Adm-11, Adm-12, Adm-13
- ❌ **FALTA:** Carregar dados reais
- ❌ **FALTA:** Filtros funcionais
- ❌ **FALTA:** Busca funcional

#### GS-6: Edição de Planos
- ✅ Tela existe: PlanosEdicaoPage.jsx
- ❌ **FALTA:** Carregar plano existente
- ❌ **FALTA:** Salvar alterações
- ❌ **FALTA:** Validações
- ❌ **FALTA:** Histórico de alterações

#### GS-7: Criar Notificações
- ✅ Tela existe: NotificacaoFormPage.jsx
- ❌ **FALTA:** Opção "Todos os clientes"
- ❌ **FALTA:** Filtro por CNAE específico (lista de CNAEs)
- ❌ **FALTA:** Filtro por Regime Tributário específico (lista de regimes)
- ❌ **FALTA:** Salvar no Directus

#### GS-8: Agendamento de Notificações
- ✅ Tela existe: NotificacaoFormPage.jsx
- ❌ **FALTA:** Opção "Enviar imediatamente" vs "Agendar"
- ❌ **FALTA:** Seleção de data/hora
- ❌ **FALTA:** Interface para múltiplas mensagens (até 3):
  - Mensagem 1: "15 dias antes" da data
  - Mensagem 2: "7 dias antes" da data
  - Mensagem 3: "Na data" determinada
- ❌ **FALTA:** Campos de data para cada mensagem
- ❌ **FALTA:** Salvar agendamento no Directus

#### GS-9: Lista de Notificações Enviadas
- ✅ Tela existe: NotificacoesListPage.jsx, RelatorioNotificacoesPage.jsx
- ❌ **FALTA:** Carregar notificações reais do Directus
- ❌ **FALTA:** Colunas: Título, Data de envio, Status
- ❌ **FALTA:** Filtros funcionais
- ❌ **FALTA:** Busca funcional

#### GS-10: Envio Multi-canal
- ✅ Tela existe: NotificacaoFormPage.jsx
- ❌ **FALTA:** Checkbox "Enviar via sistema"
- ❌ **FALTA:** Checkbox "Enviar via e-mail"
- ❌ **FALTA:** Checkbox "Enviar via WhatsApp"
- ❌ **FALTA:** Integração com Directus para envio
- ❌ **FALTA:** Status de envio por canal

#### GS-11: Gestão de Treinamentos
- ✅ Telas existem: VideosListPage.jsx, ArtigosListPage.jsx, FAQsListPage.jsx, SlidesListPage.jsx, ComentariosGestaoPage.jsx
- ❌ **FALTA:** Carregar dados reais do Directus
- ❌ **FALTA:** Upload real de vídeos
- ❌ **FALTA:** Upload real de imagens
- ❌ **FALTA:** Salvar no Directus

#### GS-12: Vídeos Exclusivos para Clientes
- ✅ Tela existe: VideoFormPage.jsx
- ❌ **FALTA:** Checkbox "Exclusivo para clientes"
- ❌ **FALTA:** Salvar opção no Directus

#### GS-13: Descrição do Vídeo
- ✅ Tela existe: VideoFormPage.jsx
- ❌ **FALTA:** Campo Descrição
- ❌ **FALTA:** Editor de texto rico (se necessário)
- ❌ **FALTA:** Salvar no Directus

#### GS-14: FAQs com Minutagem
- ✅ Tela existe: FAQFormPage.jsx
- ❌ **FALTA:** Campo Minutagem (tempo no vídeo)
- ❌ **FALTA:** Vinculação com vídeo específico (dropdown)
- ❌ **FALTA:** Salvar no Directus

#### GS-15: Artigos Exclusivos para Clientes
- ✅ Tela existe: ArtigoFormPage.jsx
- ❌ **FALTA:** Checkbox "Exclusivo para clientes"
- ❌ **FALTA:** Salvar opção no Directus

#### GS-16: Cadastro de Artigos
- ✅ Tela existe: ArtigoFormPage.jsx
- ❌ **FALTA:** Campo Título
- ❌ **FALTA:** Campo Texto (editor rico)
- ❌ **FALTA:** Upload de imagens
- ❌ **FALTA:** Salvar no Directus

#### GS-17: Editor Visual de Slides/Posters
- ✅ Tela existe: SlideFormPage.jsx
- ❌ **FALTA:** Upload de imagem
- ❌ **FALTA:** Editor visual de textos:
  - Campo Título (com edição de posição, transparência, cor de fonte, cor de fundo)
  - Campo Descrição (com edição de posição, transparência, cor de fonte, cor de fundo)
- ❌ **FALTA:** Campo Link (para redirecionamento)
- ❌ **FALTA:** Campo Período de exibição (dias, semanas, meses, permanente)
- ❌ **FALTA:** Preview do slide
- ❌ **FALTA:** Salvar no Directus

#### GS-18: Aprovar/Reprovar Comentários
- ✅ Tela existe: ComentariosGestaoPage.jsx
- ❌ **FALTA:** Carregar comentários pendentes do Directus
- ❌ **FALTA:** Botão "Aprovar"
- ❌ **FALTA:** Botão "Reprovar"
- ❌ **FALTA:** Atualizar status no Directus
- ❌ **FALTA:** Filtros (aprovados, pendentes, reprovados)

---

## 4. CM - COMERCIAL

### ✅ Telas Criadas (11 telas)
- DashboardComercialPage.jsx
- ProspectsComercialPage.jsx, ProspectDetalhesPage.jsx
- ClientesComercialPage.jsx, ClienteDetalhesComercialPage.jsx, ClienteDashboardComercialPage.jsx
- SimulacoesListPage.jsx, SimulacaoDetalhesPage.jsx
- SimulacaoComercialPage.jsx
- PreencherSimulacaoPage.jsx
- AtribuicaoLeadsPage.jsx

### ❌ Funcionalidades Faltantes (Detalhadas)

#### CM-1: Acesso às Funcionalidades
- ✅ Menu existe
- ❌ **FALTA:** Busca funcional em todas as listagens
- ❌ **FALTA:** Filtros funcionais

#### CM-2: Permissão de Atribuição
- ✅ Tela existe: AtribuicaoLeadsPage.jsx
- ❌ **FALTA:** Verificar se usuário tem permissão
- ❌ **FALTA:** Acesso a todos os prospects/clientes
- ❌ **FALTA:** Quantidade de prospects/clientes por comercial
- ❌ **FALTA:** Interface de atribuição

#### CM-3: Dashboard com Indicadores
- ✅ Tela existe: DashboardComercialPage.jsx
- ❌ **FALTA:** Indicadores reais:
  - Quantidade de prospects atribuídos ao usuário
  - Quantidade de clientes atribuídos ao usuário
  - Quantidade de clientes por contrato
  - Quantidade de clientes por regime tributário
  - Quantidade de simulações realizadas por clientes e pendentes de resposta
  - Quantidade de simulações realizadas por prospects e pendentes de resposta
- ❌ **FALTA:** Filtros: Tempo, Cliente, Prospect
- ❌ **FALTA:** Filtro por usuário comercial (se tiver permissão)
- ❌ **FALTA:** Cards clicáveis

#### CM-4: Clicar em Indicador
- ❌ **FALTA:** Redirecionar para listagem referente ao clicar

#### CM-5: Indicadores de Atribuição
- ❌ **FALTA:** Prospects sem comercial responsável (com destaque se > 0)
- ❌ **FALTA:** Clientes sem comercial responsável (com destaque se > 0)

#### CM-6: Listagem de Prospects
- ✅ Tela existe: ProspectsComercialPage.jsx
- ❌ **FALTA:** Mesmas funcionalidades de Adm-14, Adm-15, Adm-16, Adm-17
- ❌ **FALTA:** Filtrar apenas prospects atribuídos ao usuário (se não tiver permissão CM-2)

#### CM-7: Preencher Simulação para Prospect
- ✅ Tela existe: PreencherSimulacaoPage.jsx
- ❌ **FALTA:** Carregar questionário do Directus
- ❌ **FALTA:** Preencher respostas
- ❌ **FALTA:** Calcular pontuação
- ❌ **FALTA:** Enviar para 4C (integração externa)
- ❌ **FALTA:** Receber resultado do 4C
- ❌ **FALTA:** Salvar simulação no Directus

#### CM-8: Listagem de Clientes
- ✅ Tela existe: ClientesComercialPage.jsx
- ❌ **FALTA:** Mesmas funcionalidades de Adm-8, Adm-9, Adm-10
- ❌ **FALTA:** Filtrar apenas clientes atribuídos ao usuário (se não tiver permissão CM-2)

#### CM-9: Dashboard PowerBI do Cliente
- ✅ Tela existe: ClienteDashboardComercialPage.jsx
- ❌ **FALTA:** URL real do PowerBI
- ❌ **FALTA:** Iframe com PowerBI
- ❌ **FALTA:** Autenticação PowerBI
- ❌ **FALTA:** Filtros dinâmicos

#### CM-10: Lista de Empresas
- ❌ **FALTA:** Mesmas funcionalidades de Adm-11, Adm-12, Adm-13

---

## 5. SD - SUPERVISOR DE DEPARTAMENTO

### ✅ Telas Criadas (13 telas)
- SupervisorDashboardPage.jsx
- OnboardingListPage.jsx, OnboardingDetalhesPage.jsx, OnboardingGestaoPage.jsx
- CriarFechamentoPage.jsx
- AprovacaoDocumentosPage.jsx
- MarcosEntregaPage.jsx
- AtribuirCSPage.jsx
- LinksUploadPage.jsx, LinkFormPage.jsx
- DepoimentosListPage.jsx, DepoimentoFormPage.jsx
- ServicosDestaquePage.jsx

### ❌ Funcionalidades Faltantes (Detalhadas)

#### SD-1: Gerenciar Onboarding
- ✅ Telas existem
- ❌ **FALTA:** Carregar onboarding real do Directus
- ❌ **FALTA:** Gestão completa de etapas

#### SD-2: Dashboard com Indicadores
- ✅ Tela existe: SupervisorDashboardPage.jsx
- ❌ **FALTA:** Indicadores reais:
  - Quantidade de clientes em onboarding
  - Quantidade de clientes em onboarding que finalizaram menos de 50%
  - Quantidade de clientes com mais de 50% e menos de 100% do onboarding finalizado
  - Quantidade de onboardings finalizados
- ❌ **FALTA:** Buscar dados do Directus
- ❌ **FALTA:** Gráficos/visualizações

#### SD-3: Filtros do Dashboard
- ✅ Campos de filtro existem
- ❌ **FALTA:** Filtro por Data funcional
- ❌ **FALTA:** Filtro por Progresso funcional
- ❌ **FALTA:** Filtro por Tipo de contrato funcional
- ❌ **FALTA:** Filtro por Regime tributário funcional
- ❌ **FALTA:** Filtro por Status funcional

#### SD-4: Lista de Empresas em Onboarding
- ✅ Tela existe: OnboardingListPage.jsx
- ❌ **FALTA:** Carregar empresas reais do Directus
- ❌ **FALTA:** Colunas: Nome do cliente, Razão Social, Tipo de Contrato, CNPJ, Data inicial do onboarding, Etapa do Onboarding
- ❌ **FALTA:** Busca funcional
- ❌ **FALTA:** Filtros funcionais

#### SD-5: Criar Etapas de Onboarding
- ✅ Tela existe: CriarFechamentoPage.jsx
- ❌ **FALTA:** Interface para criar nova etapa
- ❌ **FALTA:** Opção "Definir onboarding como encerrado"
- ❌ **FALTA:** Salvar no Directus

#### SD-6: Marcos de Entrega
- ✅ Tela existe: MarcosEntregaPage.jsx
- ❌ **FALTA:** Interface para criar marcos
- ❌ **FALTA:** Interface para editar marcos
- ❌ **FALTA:** Visualização de progresso
- ❌ **FALTA:** Envio de notificações ao atingir marcos
- ❌ **FALTA:** Salvar no Directus

#### SD-7: Aprovar/Reprovar Documentos
- ✅ Tela existe: AprovacaoDocumentosPage.jsx
- ❌ **FALTA:** Carregar documentos pendentes do Directus
- ❌ **FALTA:** Botão "Aprovar"
- ❌ **FALTA:** Botão "Reprovar" (com campo de motivo)
- ❌ **FALTA:** Preview de documentos
- ❌ **FALTA:** Atualizar status no Directus
- ❌ **FALTA:** Filtros (aprovados, pendentes, reprovados)

#### SD-8: Atribuir CS
- ✅ Tela existe: AtribuirCSPage.jsx
- ❌ **FALTA:** Lista de CS disponíveis
- ❌ **FALTA:** Seleção de CS para empresa
- ❌ **FALTA:** Salvar atribuição no Directus

#### SD-9: Criar Links de Upload
- ✅ Tela existe: LinkFormPage.jsx
- ❌ **FALTA:** Selecionar empresa
- ❌ **FALTA:** Selecionar contatos que receberão o link
- ❌ **FALTA:** Selecionar documentos que serão anexados
- ❌ **FALTA:** Gerenciar validade do link
- ❌ **FALTA:** Gerar link único
- ❌ **FALTA:** Salvar no Directus

#### SD-10: Lista de Links
- ✅ Tela existe: LinksUploadPage.jsx
- ❌ **FALTA:** Carregar links reais do Directus
- ❌ **FALTA:** Colunas: Nome do cliente, Razão Social, CNPJ, E-mail, Último link gerado (com opção de copiar), Status do link
- ❌ **FALTA:** Botão "Criar novo link"
- ❌ **FALTA:** Busca funcional
- ❌ **FALTA:** Filtros funcionais

#### SD-11: Editar Anexos de Link
- ❌ **FALTA:** Interface para editar documentos anexados
- ❌ **FALTA:** Adicionar/remover documentos
- ❌ **FALTA:** Salvar alterações

#### SD-12: Verificar Status de Upload
- ❌ **FALTA:** Visualização de status de upload por link
- ❌ **FALTA:** Lista de documentos enviados
- ❌ **FALTA:** Progresso de upload

#### SD-13: Criar Novo Link
- ✅ Tela existe: LinkFormPage.jsx
- ❌ **FALTA:** Mesmas funcionalidades de SD-9

#### SD-14: Links Inativos Não Editáveis
- ❌ **FALTA:** Validação: links inativos não podem ser editados
- ❌ **FALTA:** Desabilitar edição na UI

#### SD-15: Serviços em Destaque
- ✅ Tela existe: ServicosDestaquePage.jsx
- ❌ **FALTA:** Lista de serviços disponíveis
- ❌ **FALTA:** Marcar serviços como destaque
- ❌ **FALTA:** Salvar no Directus

#### SD-16: Gestão de Nossos Serviços
- ❌ **FALTA:** Mesmas funcionalidades de GS-15, GS-16, GS-17

#### SD-17: Depoimentos
- ✅ Telas existem: DepoimentosListPage.jsx, DepoimentoFormPage.jsx
- ❌ **FALTA:** Carregar depoimentos reais
- ❌ **FALTA:** Criar/editar depoimentos
- ❌ **FALTA:** Upload de foto do cliente
- ❌ **FALTA:** Salvar no Directus

---

## 6. CS - SUCESSO DO CLIENTE

### ✅ Telas Criadas (9 telas)
- DashboardCSPage.jsx
- EmpresasCSPage.jsx
- ClienteDetalhesCSPage.jsx, DashboardClienteCSPage.jsx
- PesquisasListPage.jsx, PesquisaSatisfacaoFormPage.jsx, RespostasPesquisaPage.jsx
- RelacionamentoFormPage.jsx
- ExportarRelatorioPage.jsx

### ❌ Funcionalidades Faltantes (Detalhadas)

#### CS-1: Gerenciar Clientes
- ✅ Telas existem
- ❌ **FALTA:** Carregar dados reais
- ❌ **FALTA:** Filtros funcionais

#### CS-2: Dashboard com Indicadores
- ✅ Tela existe: DashboardCSPage.jsx
- ❌ **FALTA:** Indicadores reais:
  - Resultado de pesquisas de satisfação no onboarding
  - Resultado de pesquisas de satisfação de clientes fora do onboarding
  - Quantidade de contatos (reativos e proativos)
  - Frequência de contatos (reativos e proativos)
  - Churn da carteira do CS
- ❌ **FALTA:** Buscar dados do Directus
- ❌ **FALTA:** Gráficos/visualizações

#### CS-3: Listagem de Empresas
- ✅ Tela existe: EmpresasCSPage.jsx
- ❌ **FALTA:** Mesmas funcionalidades de Adm-11, Adm-12, Adm-13
- ❌ **FALTA:** Filtrar apenas empresas da carteira do CS

#### CS-4: Cadastrar Informações de Relacionamento
- ✅ Tela existe: RelacionamentoFormPage.jsx
- ❌ **FALTA:** Campo Grupo
- ❌ **FALTA:** Campo Dados da Saída
- ❌ **FALTA:** Outros campos de relacionamento
- ❌ **FALTA:** Salvar no Directus

#### CS-5: Exportar Relatório
- ✅ Tela existe: ExportarRelatorioPage.jsx
- ❌ **FALTA:** Seleção de dados para exportar
- ❌ **FALTA:** Geração de arquivo .xlsx
- ❌ **FALTA:** Download do arquivo
- ❌ **FALTA:** Integração com Directus para exportação

#### CS-6: Cadastro e Gestão de Clientes
- ✅ Telas existem
- ❌ **FALTA:** Mesmas funcionalidades de Adm-8, Adm-9, Adm-10 e CM-9
- ❌ **FALTA:** Filtrar apenas clientes da carteira do CS

#### CS-7: Enviar Pesquisa de Satisfação
- ✅ Tela existe: PesquisaSatisfacaoFormPage.jsx
- ❌ **FALTA:** Carregar questionários de pesquisa do Directus
- ❌ **FALTA:** Selecionar clientes para enviar
- ❌ **FALTA:** Selecionar momento (onboarding, pós-onboarding)
- ❌ **FALTA:** Enviar pesquisa
- ❌ **FALTA:** Salvar no Directus

---

## 7. CL - CLIENTE

### ✅ Telas Criadas (17 telas)
- DashboardClientePage.jsx
- OnboardingInicialPage.jsx, FechamentoDetalhesPage.jsx, HistoricoOnboardingPage.jsx
- UploadDocumentosPage.jsx, UploadNaoRecorrentePage.jsx, EntregaNaoRecorrentePage.jsx
- TutorialPrimeiroAcessoPage.jsx
- TreinamentosClientePage.jsx, VideoClientePage.jsx, ArtigoClientePage.jsx
- SimulacaoClientePage.jsx, ResultadoSimulacaoClientePage.jsx
- ServicosClientePage.jsx
- NotificacoesClientePage.jsx
- ContatoCSPage.jsx
- AcessoSistemasPage.jsx

### ❌ Funcionalidades Faltantes (Detalhadas)

#### CL-1: Tutorial de Primeiro Acesso
- ✅ Tela existe: TutorialPrimeiroAcessoPage.jsx
- ❌ **FALTA:** Mascote do Grupo FN
- ❌ **FALTA:** Tutorial interativo
- ❌ **FALTA:** Apresentação de cada funcionalidade
- ❌ **FALTA:** Navegação passo a passo

#### CL-2: Barra de Progresso Geral
- ✅ Tela existe: OnboardingInicialPage.jsx
- ❌ **FALTA:** Calcular progresso geral de fechamentos
- ❌ **FALTA:** Barra de progresso visual
- ❌ **FALTA:** Porcentagem de progresso
- ❌ **FALTA:** Atualização em tempo real

#### CL-3: Fechamentos Finalizados e Abertos
- ✅ Tela existe: OnboardingInicialPage.jsx, FechamentoDetalhesPage.jsx
- ❌ **FALTA:** Carregar fechamentos reais do Directus
- ❌ **FALTA:** Separar fechamentos finalizados (esquerda) e abertos (direita)
- ❌ **FALTA:** Documentos pendentes para upload
- ❌ **FALTA:** Barra de progresso individual por fechamento
- ❌ **FALTA:** Detalhes ao clicar

#### CL-4: Upload de Documentos por Link
- ✅ Tela existe: UploadDocumentosPage.jsx
- ❌ **FALTA:** Validar link do Directus
- ❌ **FALTA:** Carregar documentos necessários
- ❌ **FALTA:** Upload real de arquivos
- ❌ **FALTA:** Validação de tipos de arquivo
- ❌ **FALTA:** Preview de arquivos
- ❌ **FALTA:** Salvar no Directus

#### CL-5: Alterar CNPJ
- ✅ Tela existe: OnboardingInicialPage.jsx
- ❌ **FALTA:** Dropdown para selecionar CNPJ
- ❌ **FALTA:** Carregar empresas do cliente
- ❌ **FALTA:** Atualizar visualização ao trocar CNPJ

#### CL-6: Receber Notificações
- ✅ Tela existe: NotificacoesClientePage.jsx
- ❌ **FALTA:** Carregar notificações reais do Directus
- ❌ **FALTA:** Parabenizações ao atingir marcos
- ❌ **FALTA:** Marcar como lida
- ❌ **FALTA:** Filtros (lidas, não lidas)

#### CL-7: Contatar CS via WhatsApp
- ✅ Tela existe: ContatoCSPage.jsx
- ❌ **FALTA:** Buscar CS responsável do Directus
- ❌ **FALTA:** Link funcional de WhatsApp
- ❌ **FALTA:** Integração real com WhatsApp

#### CL-8: Acessar Treinamentos
- ✅ Telas existem: TreinamentosClientePage.jsx, VideoClientePage.jsx, ArtigoClientePage.jsx
- ❌ **FALTA:** Carregar vídeos exclusivos para clientes
- ❌ **FALTA:** Carregar artigos exclusivos para clientes
- ❌ **FALTA:** Carregar FAQs
- ❌ **FALTA:** Player de vídeo funcional
- ❌ **FALTA:** Filtros funcionais

#### CL-9: Enviar Comentários
- ✅ Telas existem: VideoClientePage.jsx, ArtigoClientePage.jsx
- ❌ **FALTA:** Formulário de comentário
- ❌ **FALTA:** Salvar comentário (status: pendente)
- ❌ **FALTA:** Feedback de envio

#### CL-10: FAQs com Minutagem
- ✅ Tela existe: VideoClientePage.jsx
- ❌ **FALTA:** Carregar FAQs relacionadas ao vídeo
- ❌ **FALTA:** Exibir minutagem
- ❌ **FALTA:** Link para pular para minutagem no vídeo

#### CL-11: Conteúdo e Aulas Seguintes
- ✅ Tela existe: VideoClientePage.jsx
- ❌ **FALTA:** Carregar sequência de vídeos
- ❌ **FALTA:** Exibir próximos vídeos
- ❌ **FALTA:** Navegação para próximo vídeo

#### CL-12: Indicador de Vídeo Assistido
- ✅ Tela existe: VideoClientePage.jsx
- ❌ **FALTA:** Marcar vídeo como assistido
- ❌ **FALTA:** Indicador visual (check, badge)
- ❌ **FALTA:** Salvar visualização no Directus

#### CL-13: Nossos Serviços
- ✅ Tela existe: ServicosClientePage.jsx
- ❌ **FALTA:** Carregar serviços reais do Directus
- ❌ **FALTA:** Serviços em destaque
- ❌ **FALTA:** Slides/posters
- ❌ **FALTA:** Depoimentos

#### CL-14: Serviços Destacados por Perfil
- ✅ Tela existe: ServicosClientePage.jsx
- ❌ **FALTA:** Filtrar serviços destacados para o cliente
- ❌ **FALTA:** Baseado no perfil/contrato do cliente

#### CL-15: Aprender a Usar Upload
- ✅ Tela existe: UploadDocumentosPage.jsx
- ❌ **FALTA:** Tutorial na primeira vez
- ❌ **FALTA:** Explicação da importância
- ❌ **FALTA:** Mensagem quando link não gerado
- ❌ **FALTA:** Mensagem quando link expirado

#### CL-16: Upload de Documentos
- ✅ Tela existe: UploadDocumentosPage.jsx
- ❌ **FALTA:** Upload real de arquivos
- ❌ **FALTA:** Validação de tipos
- ❌ **FALTA:** Preview
- ❌ **FALTA:** Salvar no Directus

#### CL-17: Upload para Contatos
- ✅ Tela existe: UploadDocumentosPage.jsx
- ❌ **FALTA:** Verificar se usuário é contato
- ❌ **FALTA:** Mesma funcionalidade para contatos

#### CL-18: Encerramento de Onboarding
- ❌ **FALTA:** Validação: todos os documentos enviados
- ❌ **FALTA:** Aprovação do supervisor
- ❌ **FALTA:** Tela de encerramento
- ❌ **FALTA:** Mensagem de conclusão

#### CL-19: Dashboard PowerBI
- ✅ Tela existe: DashboardClientePage.jsx
- ❌ **FALTA:** URL real do PowerBI
- ❌ **FALTA:** Iframe com PowerBI
- ❌ **FALTA:** Autenticação PowerBI

#### CL-20: Funcionalidades Pós-Onboarding
- ✅ Telas existem
- ❌ **FALTA:** Mesmas funcionalidades de CL-4, CL-6, CL-8, CL-13, CL-7, CL-6

#### CL-21: Acesso a Sistemas Externos
- ✅ Tela existe: AcessoSistemasPage.jsx
- ❌ **FALTA:** Links funcionais para Portal do Cliente
- ❌ **FALTA:** Links funcionais para Sieg
- ❌ **FALTA:** Links funcionais para Unicont
- ❌ **FALTA:** Autenticação SSO (se necessário)

---

## 8. TELAS PÚBLICAS

### ✅ Telas Criadas (9 telas)
- HomePage.jsx
- SimulacaoPage.jsx, ResultadoSimulacaoPage.jsx
- ContatoPage.jsx
- TreinamentosPublicPage.jsx, VideoPublicPage.jsx, ArtigoPublicPage.jsx
- ServicosPage.jsx
- ChecklistOnboardingPage.jsx

### ❌ Funcionalidades Faltantes
- ❌ **FALTA:** Carregar todos os dados reais do Directus
- ❌ **FALTA:** Todas as funcionalidades listadas em GU-6 a GU-13

---

## 📊 RESUMO QUANTITATIVO

### Telas Criadas: ~107 arquivos
### Funcionalidades Implementadas: ~15% (apenas estrutura)
### Funcionalidades Completas: ~0% (nenhuma funcionalidade 100% completa)

### Por Categoria:
- **Estrutura/UI:** ✅ 100% (telas criadas)
- **Integração API:** ❌ ~5% (apenas ClientesListPage)
- **Filtros Funcionais:** ❌ ~0% (nenhum filtro funciona)
- **Busca Funcional:** ❌ ~0% (nenhuma busca funciona)
- **Formulários Funcionais:** ❌ ~0% (nenhum formulário salva)
- **Upload de Arquivos:** ❌ ~0% (nenhum upload funciona)
- **Dashboards com Dados Reais:** ❌ ~0% (todos com dados simulados)
- **Validações:** ❌ ~0% (apenas validações básicas de UI)
- **Paginação:** ❌ ~0% (apenas em ClientesListPage)
- **Componentes de Feedback:** ✅ 100% (Toast, Loading, EmptyState criados)

---

## 🎯 PRIORIDADES DE IMPLEMENTAÇÃO

### 🔴 FASE 1: Funcionalidades Básicas (Crítico)
1. **Substituir TODOS os dados simulados por API real** (todas as 107 telas)
2. **Implementar filtros funcionais** (todas as listagens)
3. **Implementar busca funcional** (todas as listagens)
4. **Implementar paginação** (todas as listagens)
5. **Salvar formulários** (todos os formulários)

### 🟡 FASE 2: Funcionalidades Específicas (Importante)
6. **Upload de arquivos funcional** (todas as telas de upload)
7. **Campos faltantes em formulários** (peso, agendamento, etc.)
8. **Funcionalidades de massa** (marcar empresas, etc.)
9. **Validações robustas** (todos os formulários)
10. **Exportar relatórios** (CS)

### 🟢 FASE 3: Funcionalidades Avançadas (Desejável)
11. **Editor visual de slides** (Gestão)
12. **Tutorial com mascote** (Cliente)
13. **Marcos de entrega** (Supervisor)
14. **Permissões de status** (Admin)

---

## 📈 ESTIMATIVA REALISTA

### Fase 1: 3-4 semanas (funcionalidades básicas)
### Fase 2: 2-3 semanas (funcionalidades específicas)
### Fase 3: 1-2 semanas (funcionalidades avançadas)

**Total: 6-9 semanas de desenvolvimento focado**

---

## 🚨 CONCLUSÃO

**O programa está vazio porque:**
1. ✅ Estrutura está 100% pronta (telas criadas)
2. ❌ Funcionalidade está ~0% implementada
3. ❌ Dados são 100% simulados (exceto 1 tela)
4. ❌ Nenhuma integração real com Directus (exceto 1 tela)

**Para o programa ficar funcional, é necessário:**
- Substituir dados simulados em ~106 telas
- Implementar filtros em ~40+ listagens
- Implementar busca em ~40+ listagens
- Implementar salvamento em ~30+ formulários
- Implementar upload em ~10+ telas
- Adicionar ~50+ campos faltantes
- Implementar ~20+ funcionalidades específicas

**Total: ~300+ tarefas de implementação**

---

**Este documento lista TODOS os recursos que deveriam existir baseado no Mapa de Requisitos v5.0!**



