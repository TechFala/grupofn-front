# 📋 Recursos Faltantes na Plataforma - Grupo FN

**Data:** 2025-01-27  
**Baseado em:** Mapa de Requisitos v5.0 e Mapa Mental

---

## 🔍 ANÁLISE GERAL

### ✅ **Implementado:** ~75%
### ⚠️ **Parcialmente Implementado:** ~15%
### ❌ **Não Implementado:** ~10%

---

## 1. TELAS DE AUTENTICAÇÃO

### ❌ Faltante
- [ ] **PrimeiroAcessoPage** (GU-1): Link por email para definir senha
- [ ] **RecuperarSenhaPage** (GU-2): Funcional, mas precisa integração real
- [ ] **RedefinirSenhaPage**: Página para redefinir senha após clicar no link
- [ ] **VerificacaoDuasEtapasPage** (GU-5): Página de verificação em duas etapas

### ⚠️ Parcialmente Implementado
- [x] **LoginPage**: Funcional, mas modo temporário (sem senha)
- [x] **PerfilUsuarioPage** (GU-3): Funcional, mas precisa melhorias visuais

---

## 2. TELAS ADMINISTRADOR (Adm)

### ❌ Faltante / Incompleto
- [ ] **Filtros no Dashboard** (Adm-3, Adm-4):
  - [ ] Filtro por CNAE
  - [ ] Filtro por Segmentação
  - [ ] Filtro por Honorário (faixa de valores)
  - [ ] Filtro por Regime Tributário
  - [ ] Filtro por Tempo (já implementado parcialmente)
- [ ] **Filtros em UsuariosListPage** (Adm-6): Filtros por setor, status, permissões (parcialmente implementado)
- [ ] **Filtros em ClientesListPage** (Adm-10): Todos os filtros implementados ✅
- [ ] **Filtros em ProspectsListPage** (Adm-16): Todos os filtros implementados ✅
- [ ] **Filtros em EmpresasListPage** (Adm-13): Todos os filtros implementados ✅
- [ ] **Marcação de exceção em massa** (Adm-12): Selecionar empresas em massa e marcar como exceção
- [ ] **Histórico de simulações** (Adm-8, Adm-17): Ao acessar cliente/prospect, mostrar histórico completo

---

## 3. TELAS GESTÃO (GS)

### ❌ Faltante / Incompleto
- [ ] **Definir sequência de vídeos** (GS-11): Interface para ordenar vídeos (Aula 1, 2, 3...)
- [ ] **Verificação em duas etapas obrigatória** (GS-0): Forçar 2FA para usuários de Gestão

---

## 4. TELAS COMERCIAL (CM)

### ❌ Faltante / Incompleto
- [ ] **Acompanhamento das etapas do cliente** (CM-1): Não está claro o que é isso
- [ ] **Permissão de atribuição** (CM-2): Usuários com permissão extra para atribuir prospects/clientes
- [ ] **Filtros no Dashboard** (CM-3):
  - [ ] Filtrar por Tempo
  - [ ] Filtrar por Cliente
  - [ ] Filtrar por Prospect
  - [ ] Filtrar por Usuário comercial (se tiver permissão)
- [ ] **Indicadores destacados** (CM-5): Prospects/Clientes sem comercial responsável com destaque se > 0
- [ ] **Preencher simulação para prospects** (CM-7): Preencher simulação para prospects que ainda não realizaram
- [ ] **Dashboard Power BI do cliente** (CM-9): Visualizar dashboard em Power BI do cliente selecionado
- [ ] **Integração com 4C** (CM menciona): Todas as simulações devem ser levadas ao 4C

---

## 5. TELAS SUPERVISOR DE DEPARTAMENTO (SD)

### ❌ Faltante / Incompleto
- [ ] **Filtros no Dashboard** (SD-3): Filtrar por Data, Progresso, Tipo de contrato, Regime tributário, Status
- [ ] **Criar novas etapas de onboarding** (SD-5): Criar novas etapas ou definir se onboarding está encerrado
- [ ] **Definir marcos de entregas** (SD-6): Definir marcos para envio de notificações ao cliente
- [ ] **Aprovar upload de documentos** (SD-7): Aprovar ou não upload de documentos realizados pelo cliente
- [ ] **Atribuir CS responsável** (SD-8): Atribuir CS responsável por empresa (em lote)
- [ ] **Editar anexos de link** (SD-11): Editar os anexos de um link selecionado
- [ ] **Verificar status de upload** (SD-12): Verificar status de upload
- [ ] **Links inativos não podem ser editados** (SD-14): Validação de que links inativos não podem ser editados
- [ ] **Definir serviços em destaque** (SD-15): Definir quais serviços devem aparecer em destaque para o Cliente
- [ ] **Criar/editar depoimentos** (SD-17): Criar e editar cards com depoimentos de outros clientes

---

## 6. TELAS CLIENTE (CL)

### ❌ Faltante / Incompleto
- [ ] **Tutorial primeiro acesso** (CL-1): Tutorial com mascote do Grupo FN (parcialmente implementado)
- [ ] **Alterar CNPJ na tela inicial** (CL-5): Seletor de CNPJ implementado ✅
- [ ] **Encerramento do onboarding** (CL-18): Quando todos os documentos forem enviados e supervisor entender que deve encerrar

---

## 7. TELAS CS (Sucesso do Cliente)

### ❌ Faltante / Incompleto
- [ ] **Cadastrar informações de relacionamento** (CS-4): Cadastrar novas informações (Grupo, Dados da Saída)
- [ ] **Exportar relatório .xlsx** (CS-5): Extrair relatório em .xlsx com informações das empresas
- [ ] **Enviar pesquisas de satisfação** (CS-7): Enviar pesquisas para clientes em diferentes momentos

---

## 8. INTEGRAÇÕES EXTERNAS

### ❌ Faltante
- [ ] **Integração com 4C** (Comercial): Enviar simulações para plataforma 4C
- [ ] **Integração com Power BI** (Cliente, Comercial): Embed de dashboards do Power BI
- [ ] **Integração com WhatsApp** (Notificações): Envio real de mensagens via WhatsApp
- [ ] **Integração com Email** (Notificações): Envio real de emails

---

## 9. FUNCIONALIDADES ESPECÍFICAS

### ❌ Faltante
- [ ] **Agendamento de treinamentos ao vivo** (Mencionado no mapa mental)
- [ ] **Modal de confirmação Salvar/Cancelar** (GU-14): Modal antes de finalizar ações
- [ ] **Chat/WhatsApp integrado** (GU-10): Chat integrado na landing page
- [ ] **Cadastro de clientes público** (GU-13 menciona): Formulário público para cadastro

---

## 10. MELHORIAS DE DESIGN

### ⚠️ Em Andamento
- [x] Glassmorphism aplicado na página de login
- [x] Design system criado
- [ ] **Aplicar glassmorphism em todas as páginas internas**
- [ ] **Melhorar contraste nas páginas de serviços** (letra branca em fundo branco)
- [ ] **Aplicar animações suaves em todas as páginas**
- [ ] **Melhorar cards e tabelas com sombras elegantes**

---

## 📊 RESUMO POR PRIORIDADE

### 🔴 **Alta Prioridade**
1. Aplicar glassmorphism em toda plataforma
2. Melhorar contraste nas páginas de serviços
3. Integração com 4C (Comercial)
4. Integração com Power BI (Cliente, Comercial)
5. Tutorial primeiro acesso completo (CL-1)

### 🟡 **Média Prioridade**
1. Filtros faltantes em dashboards
2. Funcionalidades de Supervisor (SD-5 a SD-17)
3. Funcionalidades de CS (CS-4, CS-5, CS-7)
4. Verificação em duas etapas (GU-5, GS-0)

### 🟢 **Baixa Prioridade**
1. Agendamento de treinamentos ao vivo
2. Chat/WhatsApp integrado
3. Cadastro público de clientes

---

## 🎯 PRÓXIMOS PASSOS RECOMENDADOS

1. **Aplicar glassmorphism em todas as páginas internas**
2. **Corrigir contraste nas páginas de serviços**
3. **Implementar funcionalidades críticas faltantes**
4. **Completar integrações externas**

