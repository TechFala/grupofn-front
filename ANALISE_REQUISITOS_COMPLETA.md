# Análise Completa: Requisitos vs Implementação

**Data:** 2025-01-27  
**Baseado em:** Mapa de Requisitos v5.0 e Mapa Mental

---

## 🔍 PROBLEMA IDENTIFICADO: Checklist de Onboarding Antecipado

### ❌ Situação Atual
- O **Checklist de Onboarding Antecipado** está acessível publicamente em `/checklist-onboarding`
- Está linkado na landing page (página pública)
- É uma página separada

### ✅ Conforme Requisitos

**Mapa de Requisitos GU-12:**
> "Na tela inicial o usuário terá acesso a uma página de Checklist de Onboarding Antecipado"

**Mapa Mental linha 300:**
> "Checklist de onboarding antecipado" está na seção "GU/Prospect" (usuários não logados)

**Conclusão:** O checklist **DEVE** estar acessível publicamente, mas **NÃO** deve ser a introdução ao onboarding real.

### ⚠️ Confusão Identificada

O **Onboarding REAL** (CL-1 a CL-18) é **APENAS para clientes logados**:
- Começa após o primeiro login (CL-1: "Ao acessar o sistema por meio de login")
- É um processo de 3 meses (CL-2 a CL-17)
- Inclui upload de documentos, fechamentos, etc.

O **Checklist de Onboarding Antecipado** (GU-12) é **para prospects**:
- É informativo
- Mostra o que será necessário
- Não é o onboarding em si

---

## 📋 FUNCIONALIDADES FALTANTES NO FRONTEND

### 1. TELAS PÚBLICAS (GU/Prospect)

#### ✅ Implementado
- [x] HomePage (landing page)
- [x] SimulacaoPage
- [x] ResultadoSimulacaoPage
- [x] ContatoPage
- [x] TreinamentosPublicPage
- [x] VideoPublicPage
- [x] ArtigoPublicPage
- [x] ServicosPage
- [x] ChecklistOnboardingPage

#### ❌ Faltante
- [ ] **Cadastro de clientes** (GU-13 menciona, mas não está claro onde)
- [ ] **Chat/WhatsApp** integrado na landing (GU-10 menciona contato via WhatsApp)

---

### 2. TELAS DE AUTENTICAÇÃO

#### ✅ Implementado
- [x] LoginPage

#### ❌ Faltante
- [ ] **PrimeiroAcessoPage** (GU-1: "Receber por e-mail um link para definir a senha")
- [ ] **RecuperarSenhaPage** (GU-2: "Recuperar senha usando conta de e-mail")
- [ ] **RedefinirSenhaPage**
- [ ] **VerificacaoDuasEtapasPage** (GU-5: "Escolher se deseja ativar verificação em duas etapas")
- [ ] **PerfilUsuarioPage** (GU-3: "Visualizar seu próprio perfil de usuário e editar a senha")

---

### 3. TELAS ADMINISTRADOR (Adm)

#### ✅ Implementado
- [x] DashboardPage (Adm-1, Adm-2)
- [x] UsuariosListPage (Adm-5)
- [x] UsuarioFormPage (Adm-7)
- [x] ClientesListPage (Adm-8)
- [x] ClienteFormPage (Adm-9)
- [x] ProspectsListPage (Adm-14)
- [x] ProspectFormPage (Adm-15)
- [x] EmpresasListPage (Adm-11)
- [x] QuestionariosListPage (Adm-18)
- [x] QuestionarioFormPage (Adm-18, Adm-19)
- [x] PlanosListPage (Adm-20)
- [x] PlanoFormPage (Adm-20)
- [x] AuditoriaPage (Adm-21)
- [x] StatusCustomizadosListPage (Adm-22)

#### ❌ Faltante / Incompleto
- [ ] **Filtros no Dashboard** (Adm-3, Adm-4): Filtros por CNAE, Segmentação, Honorário, Regime Tributário, Tempo
- [ ] **Filtros em UsuariosListPage** (Adm-6): Filtros por setor, status, permissões
- [ ] **Filtros em ClientesListPage** (Adm-10): Filtros por UF, Status, Tipo de Contrato, resultado de simulação, status de simulação, exceção
- [ ] **Filtros em ProspectsListPage** (Adm-16): Filtros por resultado de simulação, status de simulação, UF
- [ ] **Filtros em EmpresasListPage** (Adm-13): Filtros por CNAE, UF, Regime Tributário, Exceção
- [ ] **Marcação de exceção em massa** (Adm-12): Selecionar empresas em massa e marcá-las como exceção
- [ ] **Histórico de simulações** (Adm-8): Ao acessar cliente, mostrar histórico de simulações
- [ ] **Histórico de simulações** (Adm-17): Ao acessar prospect, mostrar histórico de simulações

---

### 4. TELAS GESTÃO (GS)

#### ✅ Implementado
- [x] DashboardGestaoPage (GS-2)
- [x] ProspectsListPage (GS-3)
- [x] ClientesListPage (GS-4)
- [x] EmpresasListPage (GS-5)
- [x] PlanosEdicaoPage (GS-6)
- [x] NotificacoesListPage (GS-7, GS-8, GS-9)
- [x] NotificacaoFormPage (GS-7, GS-8, GS-10)
- [x] VideosListPage (GS-11)
- [x] VideoFormPage (GS-12, GS-13)
- [x] ArtigosListPage (GS-11)
- [x] ArtigoFormPage (GS-15, GS-16)
- [x] FAQsListPage (GS-11)
- [x] FAQFormPage (GS-14)
- [x] SlidesListPage (GS-11)
- [x] SlideFormPage (GS-17)
- [x] ComentariosGestaoPage (GS-18)
- [x] SobreNosPage
- [x] ConfiguracaoSimulacaoPage

#### ❌ Faltante / Incompleto
- [ ] **Definir sequência de vídeos** (GS-11): "Definir sequência de vídeos recomendada (Aula 1, 2, 3...)"
- [ ] **Verificação em duas etapas obrigatória** (GS-0): "Por padrão o login destes usuários terá verificação em duas etapas"

---

### 5. TELAS COMERCIAL (CM)

#### ✅ Implementado
- [x] DashboardComercialPage (CM-3)
- [x] ProspectsListPage (CM-6)
- [x] ClientesListPage (CM-8)
- [x] EmpresasListPage (CM-10)

#### ❌ Faltante / Incompleto
- [ ] **Acompanhamento das etapas do cliente** (CM-1): Não está claro o que é isso
- [ ] **Permissão de atribuição** (CM-2): Usuários com permissão extra para atribuir prospects/clientes a outros comerciais
- [ ] **Filtros no Dashboard** (CM-3): Filtrar por Tempo, Cliente, Prospect, Usuário comercial (se tiver permissão)
- [ ] **Indicadores destacados** (CM-5): Prospects/Clientes sem comercial responsável devem aparecer com destaque se > 0
- [ ] **Preencher simulação para prospects** (CM-7): Preencher simulação para prospects que ainda não realizaram
- [ ] **Dashboard Power BI do cliente** (CM-9): Visualizar dashboard em Power BI do cliente selecionado
- [ ] **Integração com 4C** (CM menciona): Todas as simulações devem ser levadas ao 4C

---

### 6. TELAS SUPERVISOR DE DEPARTAMENTO (SD)

#### ✅ Implementado
- [x] SupervisorDashboardPage (SD-2)
- [x] OnboardingListPage (SD-4)
- [x] LinksUploadListPage (SD-10)
- [x] LinkUploadFormPage (SD-9, SD-13)

#### ❌ Faltante / Incompleto
- [ ] **Filtros no Dashboard** (SD-3): Filtrar por Data, Progresso, Tipo de contrato, Regime tributário, Status
- [ ] **Criar novas etapas de onboarding** (SD-5): Criar novas etapas ou definir se onboarding está encerrado
- [ ] **Definir marcos de entregas** (SD-6): Definir marcos para envio de notificações ao cliente
- [ ] **Aprovar upload de documentos** (SD-7): Aprovar ou não upload de documentos realizados pelo cliente
- [ ] **Atribuir CS responsável** (SD-8): Atribuir CS responsável por empresa (em lote - SD-1.3.1)
- [ ] **Editar anexos de link** (SD-11): Editar os anexos de um link selecionado
- [ ] **Verificar status de upload** (SD-12): Verificar status de upload
- [ ] **Links inativos não podem ser editados** (SD-14): Validação de que links inativos não podem ser editados
- [ ] **Definir serviços em destaque** (SD-15): Definir quais serviços devem aparecer em destaque para o Cliente
- [ ] **Criar/editar depoimentos** (SD-17): Criar e editar cards com depoimentos de outros clientes

---

### 7. TELAS CLIENTE (CL)

#### ✅ Implementado
- [x] DashboardClientePage (CL-19)
- [x] OnboardingInicialPage (CL-1, CL-2, CL-3)
- [x] UploadDocumentosPage (CL-4, CL-15, CL-16, CL-17)
- [x] FechamentoDetalhesPage (CL-3)
- [x] TreinamentosClientePage (CL-8)
- [x] VideoClientePage (CL-9, CL-10, CL-11, CL-12)
- [x] ArtigoClientePage (CL-9)
- [x] ServicosClientePage (CL-13, CL-14)
- [x] NotificacoesClientePage (CL-6)
- [x] ContatoCSPage (CL-7)
- [x] AcessoSistemasPage (CL-21)
- [x] SimulacaoClientePage (CL-20)
- [x] ResultadoSimulacaoClientePage
- [x] HistoricoOnboardingPage (CL-20)

#### ❌ Faltante / Incompleto
- [ ] **Tutorial primeiro acesso** (CL-1): "Ao acessar o sistema por meio de login, o usuário poderá navegar por um tutorial que apresentará cada funcionalidade para ele, em companhia do mascote do Grupo FN"
- [ ] **Alterar CNPJ na tela inicial** (CL-5): "Alterar de CNPJ na tela inicial pra verificar as demais empresas"
- [ ] **Encerramento do onboarding** (CL-18): "Quando todos os documentos forem enviados e o supervisor de departamento entender que o Onboarding deve ser encerrado, o processo terminará"

---

### 8. TELAS CS (Sucesso do Cliente)

#### ✅ Implementado
- [x] CSDashboardPage (CS-2)
- [x] EmpresasListPage (CS-3)
- [x] ClientesListPage (CS-6)

#### ❌ Faltante / Incompleto
- [ ] **Cadastrar informações de relacionamento** (CS-4): Cadastrar novas informações de relacionamento, como Grupo e Dados da Saída
- [ ] **Exportar relatório .xlsx** (CS-5): Extrair relatório em .xlsx contendo informações das empresas e novos dados cadastrados
- [ ] **Enviar pesquisas de satisfação** (CS-7): Enviar pesquisas de satisfação para clientes em diferentes momentos do onboarding ou da jornada

---

## 🎯 CORREÇÕES NECESSÁRIAS

### 1. Checklist de Onboarding Antecipado

**Problema:** O usuário sente que está no lugar errado.

**Análise:**
- ✅ Está correto estar público (GU-12)
- ✅ Está correto estar acessível da landing page
- ⚠️ Pode estar sendo confundido com o onboarding real

**Solução:**
1. Manter o checklist público
2. Deixar claro que é **informativo** e **antecipado**
3. Adicionar texto explicativo: "Este é um guia informativo. O onboarding real começa após você se tornar cliente e fazer login."

### 2. Onboarding Real (Clientes Logados)

**Problema:** O onboarding real deve começar **apenas após login** (CL-1).

**Solução:**
1. Garantir que `OnboardingInicialPage` só seja acessível para clientes logados
2. Implementar o tutorial com mascote (CL-1)
3. Implementar a barra de progressão (CL-2)
4. Implementar o kanban de fechamentos (CL-3)

---

## 📊 RESUMO DE STATUS

### ✅ Totalmente Implementado
- Telas Públicas básicas (8/9)
- Telas Admin (12/12, mas faltam filtros)
- Telas Gestão (15/17, faltam detalhes)
- Telas Cliente estrutura (13/16, faltam funcionalidades)

### ⚠️ Parcialmente Implementado
- Filtros em listagens (faltam em várias telas)
- Integrações externas (4C, Power BI)
- Verificação em duas etapas
- Tutorial primeiro acesso

### ❌ Não Implementado
- Primeiro acesso / definição de senha
- Recuperação de senha
- Pesquisas de satisfação (CS)
- Depoimentos (Supervisor)
- Exportação de relatórios (CS)

---

## 🔧 PRÓXIMOS PASSOS RECOMENDADOS

1. **Corrigir posicionamento do Checklist de Onboarding Antecipado**
   - Adicionar texto explicativo
   - Deixar claro que é informativo

2. **Implementar funcionalidades críticas faltantes**
   - Tutorial primeiro acesso (CL-1)
   - Filtros em todas as listagens
   - Verificação em duas etapas

3. **Completar integrações**
   - 4C (Comercial)
   - Power BI (Cliente, Comercial)

4. **Implementar funcionalidades de onboarding real**
   - Kanban de fechamentos
   - Barra de progressão
   - Upload de documentos com aprovação

