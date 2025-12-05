# Telas Faltantes - Plataforma FN

**Data:** 2025-01-27  
**Status:** Análise do que ainda precisa ser criado

---

## ✅ Telas Já Criadas (6 telas)

1. ✅ HomePage (Pública)
2. ✅ SimulacaoPage (Pública)
3. ✅ LoginPage (Auth)
4. ✅ DashboardPage (Admin)
5. ✅ ClientesListPage (Admin)
6. ✅ App.jsx (Configuração)

---

## ❌ TELAS FALTANTES

### 📄 1. TELAS PÚBLICAS (7 faltando de 9)

- [ ] **1.3. Tela de Resultado da Simulação (Pública)**
  - Exibe planos sugeridos após simulação
  - Lista de planos indicados (sem valores)
  - Formulário de dados de contato

- [ ] **1.4. Tela de Contato (Pública)**
  - Formulário para prospects entrarem em contato
  - Campos: Nome, E-mail, Telefone, CPF, Mensagem
  - Integração com WhatsApp

- [ ] **1.5. Tela de Treinamentos (Pública)**
  - Lista de vídeos públicos
  - Lista de artigos públicos
  - Perguntas Frequentes
  - Filtros por categoria/módulo

- [ ] **1.6. Tela de Vídeo de Treinamento (Pública)**
  - Player de vídeo
  - Descrição do vídeo
  - FAQs relacionadas ao vídeo (com minutagem)
  - Comentários (aprovados)
  - Conteúdo e aulas seguintes

- [ ] **1.7. Tela de Artigo (Pública)**
  - Título, conteúdo, imagens
  - Comentários (aprovados)
  - Artigos relacionados

- [ ] **1.8. Tela "Nossos Serviços" (Pública)**
  - Cards de serviços
  - Serviços em destaque
  - Slides/posters
  - Depoimentos de clientes
  - Links para serviços externos (Portal, Sieg, Unicont)

- [ ] **1.9. Tela de Checklist de Onboarding Antecipado (Pública)**
  - Lista de documentos necessários
  - Informações sobre o processo
  - Etapas do onboarding
  - Contatos do Grupo FN

---

### 🔐 2. TELAS DE AUTENTICAÇÃO (4 faltando de 5)

- [ ] **2.2. Tela de Recuperação de Senha**
  - Campo: E-mail
  - Envio de link por e-mail

- [ ] **2.3. Tela de Redefinição de Senha**
  - Campos: Nova senha, Confirmar senha
  - Validação de token do link

- [ ] **2.4. Tela de Primeiro Acesso / Definição de Senha**
  - Campos: Nova senha, Confirmar senha
  - Validação de token do link enviado por e-mail

- [ ] **2.5. Tela de Verificação em Duas Etapas**
  - Campo para código de verificação
  - Opção de reenviar código

---

### 👨‍💼 3. TELAS ADMINISTRADOR (16 faltando de 18)

- [ ] **3.2. Lista de Usuários**
  - Colunas: Nome, Setor, E-mail, Permissões, Status
  - Barra de busca
  - Filtros: Setor, Status, Permissões
  - Botão "Novo Usuário"
  - Ações: Editar, Visualizar, Desativar

- [ ] **3.3. Cadastro/Edição de Usuário**
  - Campos: Nome, Setor, E-mail, Permissões
  - Botões: Salvar, Cancelar
  - Modal de confirmação

- [ ] **3.5. Cadastro/Edição de Cliente**
  - Campos: Nome, E-mail, CPF, CNPJs, Exceção, Tipo de contrato
  - Botões: Salvar, Cancelar
  - Modal de confirmação

- [ ] **3.6. Detalhes do Cliente**
  - Informações completas do cliente
  - Lista de empresas vinculadas
  - Histórico de simulações por empresa
  - Ações: Editar, Voltar

- [ ] **3.7. Lista de Empresas**
  - Colunas: Razão Social, CNPJ, CNAE, UF, Regime Tributário, Exceção
  - Barra de busca
  - Filtros: CNAE, UF, Regime Tributário, Exceção
  - Seleção em massa
  - Ação: Marcar como exceção em massa

- [ ] **3.8. Lista de Prospects**
  - Colunas: Nome, E-mail, Telefone, Endereço, Simulação
  - Barra de busca
  - Filtros: Resultado de simulação, Status de simulação, UF
  - Botão "Novo Prospect"
  - Ações: Editar, Visualizar, Ver histórico de simulações

- [ ] **3.9. Cadastro/Edição de Prospect**
  - Campos: Nome, E-mail, Telefone, CPF, Simulação
  - Botões: Salvar, Cancelar
  - Modal de confirmação

- [ ] **3.10. Detalhes do Prospect**
  - Informações completas do prospect
  - Histórico de simulações
  - Ações: Editar, Voltar

- [ ] **3.11. Lista de Questionários**
  - Colunas: Nome, Tipo, Status, Data de criação
  - Filtros: Tipo, Status
  - Botão "Novo Questionário"
  - Ações: Editar, Visualizar, Duplicar, Excluir

- [ ] **3.12. Cadastro/Edição de Questionário**
  - Campos: Nome, Tipo, Descrição, Status
  - Lista de perguntas vinculadas
  - Botão "Adicionar Pergunta"
  - Botões: Salvar, Cancelar

- [ ] **3.13. Cadastro/Edição de Pergunta**
  - Campos: Texto, Tipo, Ordem, Obrigatória, Status
  - Lista de opções de resposta (se aplicável)
  - Campo de peso para cada opção
  - Botões: Salvar, Cancelar

- [ ] **3.14. Lista de Planos**
  - Colunas: Nome, Preço, Pontuação mínima, Status
  - Filtros: Status
  - Botão "Novo Plano"
  - Ações: Editar, Visualizar, Excluir

- [ ] **3.15. Cadastro/Edição de Plano**
  - Campos: Nome, Preço, Funcionalidades, Documentos necessários, Tempo onboarding, Pontuação mínima, Status
  - Botões: Salvar, Cancelar
  - Modal de confirmação

- [ ] **3.16. Relatório de Auditoria de Planos**
  - Filtros: Período de tempo
  - Colunas: Usuário, Data, Campo editado, Valor anterior, Valor novo
  - Exportação em PDF/Excel
  - Botão "Gerar Relatório"

- [ ] **3.17. Lista de Status Customizados**
  - Colunas: Nome, Finalidade, Cor, Ativo
  - Filtros: Finalidade, Ativo
  - Botão "Novo Status"
  - Ações: Editar, Visualizar, Excluir

- [ ] **3.18. Cadastro/Edição de Status Customizado**
  - Campos: Nome, Finalidade, Cor, Ativo
  - Lista de usuários com permissão
  - Botões: Salvar, Cancelar

---

### 📊 4. TELAS GESTÃO (17 faltando de 17)

- [ ] **4.1. Dashboard Gestão (PowerBI)**
  - Visualização de dashboard PowerBI
  - Filtros interativos

- [ ] **4.5. Edição de Planos (GS)**
  - Mesmos campos do cadastro
  - Apenas edição (sem criar novos)

- [ ] **4.6. Lista de Notificações**
  - Colunas: Título, Data de envio, Status
  - Filtros: Status, Data
  - Botão "Nova Notificação"
  - Ações: Editar, Visualizar, Enviar, Excluir

- [ ] **4.7. Cadastro/Edição de Notificação**
  - Campos: Título, Mensagem
  - Destinatários (Todos, CNAE, Regime)
  - Agendamento (imediato ou até 3 mensagens)
  - Canais: Sistema, E-mail, WhatsApp
  - Botões: Salvar, Cancelar, Enviar

- [ ] **4.8. Gestão de Treinamentos**
  - Menu principal com links para:
    - Upload de vídeos
    - Cadastro de FAQs
    - Cadastro de artigos
    - Gestão de slides/posters
    - Gestão de comentários

- [ ] **4.9. Lista de Vídeos**
  - Colunas: Título, Descrição, Ordem sequência, Exclusivo cliente, Status
  - Filtros: Status, Exclusivo cliente
  - Botão "Novo Vídeo"
  - Ações: Editar, Visualizar, Excluir

- [ ] **4.10. Cadastro/Edição de Vídeo**
  - Campos: Título, Descrição, URL, Duração, Ordem sequência, Exclusivo cliente, Status
  - Upload de vídeo
  - Botões: Salvar, Cancelar

- [ ] **4.11. Lista de Perguntas Frequentes**
  - Colunas: Pergunta, Vídeo relacionado, Minutagem, Ordem, Status
  - Filtros: Vídeo, Status
  - Botão "Nova FAQ"
  - Ações: Editar, Visualizar, Excluir

- [ ] **4.12. Cadastro/Edição de FAQ**
  - Campos: Pergunta, Resposta, Vídeo relacionado, Minutagem, Ordem, Status
  - Botões: Salvar, Cancelar

- [ ] **4.13. Lista de Artigos**
  - Colunas: Título, Categoria, Exclusivo cliente, Visualizações, Status
  - Filtros: Status, Exclusivo cliente, Categoria
  - Botão "Novo Artigo"
  - Ações: Editar, Visualizar, Excluir

- [ ] **4.14. Cadastro/Edição de Artigo**
  - Campos: Título, Conteúdo (rich text), Imagem de capa, Exclusivo cliente, Categoria, Status
  - Editor de texto rico
  - Upload de imagens
  - Botões: Salvar, Cancelar

- [ ] **4.15. Lista de Slides/Posters**
  - Colunas: Título, Período de exibição, Status
  - Filtros: Status
  - Botão "Novo Slide"
  - Ações: Editar, Visualizar, Excluir

- [ ] **4.16. Cadastro/Edição de Slide/Poster**
  - Campos: Título, Descrição
  - Upload de imagem
  - Edição de texto (Posição X/Y, Transparência, Cores)
  - Link de destino
  - Período de exibição
  - Botões: Salvar, Cancelar

- [ ] **4.17. Gestão de Comentários em Vídeos**
  - Colunas: Vídeo, Autor, Comentário, Data, Status
  - Filtros: Vídeo, Status
  - Ações: Aprovar, Reprovar, Visualizar

---

### 💼 5. TELAS COMERCIAL (9 faltando de 9)

- [ ] **5.1. Dashboard Comercial**
  - Indicadores: Prospects atribuídos, Clientes atribuídos, Clientes por contrato, Clientes por regime, Simulações pendentes
  - Indicadores extras (permissão especial): Prospects/Clientes sem comercial
  - Filtros: Tempo, Cliente, Prospect, Usuário comercial
  - Links clicáveis

- [ ] **5.4. Dashboard PowerBI do Cliente**
  - Visualização de dashboard PowerBI do cliente selecionado
  - Filtros interativos

- [ ] **5.6. Lista de Simulações**
  - Simulações de Clientes e Prospects
  - Colunas: Tipo, Nome de contato, CPF/CNPJ, Botão WhatsApp, Status
  - Filtros: Tipo, Status, Cliente/Prospect
  - Ações: Visualizar detalhes, Editar, Enviar para 4C

- [ ] **5.7. Detalhes da Simulação**
  - Informações do questionário respondido
  - Respostas dadas
  - Pontuação total
  - Planos sugeridos
  - Status de sincronização com 4C
  - Ações: Editar, Enviar para 4C, Voltar

- [ ] **5.8. Preencher Simulação para Prospect**
  - Mesmo formulário da simulação pública
  - Salvar como simulação do prospect
  - Enviar para 4C automaticamente

- [ ] **5.9. Atribuição de Prospects/Clientes (Permissão Especial)**
  - Lista de prospects sem comercial
  - Lista de clientes sem comercial
  - Seleção múltipla
  - Atribuição em massa a comercial
  - Visualização de carteira de cada comercial

---

### 🎯 6. TELAS SUPERVISOR DE DEPARTAMENTO (12 faltando de 12)

- [ ] **6.1. Dashboard Supervisor de Departamento**
  - Indicadores: Clientes em onboarding, < 50% finalizado, 50-100% finalizado, Finalizados
  - Filtros: Data, Progresso, Tipo de contrato, Regime tributário, Status
  - Links clicáveis

- [ ] **6.2. Lista de Clientes em Onboarding**
  - Colunas: Nome do cliente, Razão Social, Tipo de Contrato, CNPJ, Data inicial, Etapa, Progresso
  - Filtros: Tipo de contrato, Regime tributário, Status, Progresso
  - Ações: Visualizar detalhes, Gerenciar onboarding

- [ ] **6.3. Gestão de Onboarding da Empresa**
  - Informações da empresa
  - Lista de fechamentos
  - Progresso geral
  - Ações: Criar etapa, Encerrar onboarding, Atribuir CS, Definir marcos, Aprovar documentos

- [ ] **6.4. Criar/Editar Etapa de Onboarding**
  - Campos: Nome, Descrição, Ordem, Status
  - Lista de documentos necessários
  - Botões: Salvar, Cancelar

- [ ] **6.5. Lista de Links de Upload**
  - Colunas: Nome do cliente, Razão Social, CNPJ, E-mail, Último link, Status
  - Filtros: Status, Empresa
  - Botão "Criar Novo Link"
  - Ações: Editar (apenas ativos), Visualizar, Copiar link

- [ ] **6.6. Criar/Editar Link de Upload**
  - Selecionar empresa
  - Selecionar contatos que receberão o link
  - Selecionar documentos que serão anexados
  - Data de validade
  - Status (ativo/inativo)
  - Botões: Salvar, Cancelar, Enviar por e-mail
  - Validação: Links inativos não podem ser editados

- [ ] **6.7. Aprovação de Documentos**
  - Colunas: Empresa, Fechamento, Documento, Enviado por, Data de envio, Status
  - Filtros: Empresa, Fechamento, Status
  - Ações: Aprovar, Reprovar, Visualizar documento

- [ ] **6.8. Definir Marcos de Entrega**
  - Lista de marcos configurados
  - Criar novo marco
  - Editar marco existente
  - Associar notificações aos marcos

- [ ] **6.9. Atribuição de CS Responsável**
  - Lista de empresas
  - Seleção múltipla
  - Atribuição em massa a CS
  - Visualização de CS atual

- [ ] **6.10. Gestão de Serviços em Destaque**
  - Lista de serviços
  - Marcar/desmarcar como destaque
  - Ordem de exibição
  - Filtros por perfil de cliente

- [ ] **6.11. Gestão de Depoimentos**
  - Colunas: Nome do cliente, Empresa, Avaliação, Ordem, Status
  - Filtros: Status
  - Botão "Novo Depoimento"
  - Ações: Editar, Visualizar, Excluir

- [ ] **6.12. Cadastro/Edição de Depoimento**
  - Campos: Nome do cliente, Empresa, Cargo, Foto, Depoimento, Avaliação (1-5), Ordem, Status
  - Upload de foto
  - Botões: Salvar, Cancelar

---

### 👥 7. TELAS SUCESSO DO CLIENTE (8 faltando de 8)

- [ ] **7.1. Dashboard CS**
  - Indicadores: Pesquisas de satisfação (onboarding e fora), Contatos (reativos/proativos), Frequência, Churn
  - Filtros: Período, Cliente
  - Links clicáveis

- [ ] **7.3. Cadastro de Informações de Relacionamento**
  - Campos: Grupo, Dados da Saída, Observações
  - Vinculado à empresa
  - Botões: Salvar, Cancelar

- [ ] **7.4. Exportação de Relatório**
  - Seleção de empresas
  - Seleção de campos a exportar
  - Incluir informações de relacionamento
  - Botão "Exportar .xlsx"

- [ ] **7.6. Lista de Pesquisas de Satisfação**
  - Colunas: Cliente, Empresa, Questionário, Data de envio, Data de resposta, Pontuação, Status
  - Filtros: Cliente, Status, Período
  - Botão "Nova Pesquisa"
  - Ações: Visualizar respostas, Reenviar

- [ ] **7.7. Enviar Pesquisa de Satisfação**
  - Selecionar questionário (tipo: Pesquisa de Satisfação)
  - Selecionar cliente/empresa
  - Selecionar momento (onboarding ou pós-onboarding)
  - Data de envio
  - Botões: Enviar, Cancelar

- [ ] **7.8. Visualização de Respostas da Pesquisa**
  - Informações do cliente
  - Questionário respondido
  - Respostas dadas
  - Pontuação total
  - Data de resposta
  - Ações: Exportar, Voltar

---

### 👤 8. TELAS CLIENTE (15 faltando de 15)

- [ ] **8.1. Tutorial de Primeiro Acesso**
  - Apresentação de cada funcionalidade
  - Mascote do Grupo FN
  - Opção de pular (skip)
  - Opção de repassar pelo tutorial

- [ ] **8.2. Tela Inicial do Cliente (Onboarding)**
  - Barra de progressão geral (porcentagem)
  - Seletor de CNPJ (se tiver múltiplos)
  - Fechamentos Finalizados (lado esquerdo)
  - Fechamentos Abertos (lado direito)
  - Documentos pendentes para upload
  - Barra de progresso individual
  - Prazo por indicação visual
  - Alertas de prazo
  - Notificações e parabenizações
  - Botão de contato com CS via WhatsApp

- [ ] **8.3. Detalhes do Fechamento**
  - Informações do fechamento
  - Lista de documentos necessários
  - Status de cada documento (pendente, em análise, concluído)
  - Upload de documentos
  - Opção de marcar documento como "não tenho" com justificativa
  - Progresso do fechamento
  - Ações: Voltar, Upload

- [ ] **8.4. Tela de Upload de Documentos**
  - Tutorial na primeira vez
  - Lista de documentos solicitados
  - Upload de arquivos
  - Status de cada documento
  - Validação de link (ativo/expirado)
  - Mensagem se link não gerado ou expirado
  - Botões: Enviar, Cancelar

- [ ] **8.5. Tela de Treinamentos (Cliente)**
  - Lista de vídeos disponíveis
  - Lista de artigos disponíveis
  - Perguntas Frequentes
  - Filtros por categoria/módulo
  - Indicador de vídeos assistidos

- [ ] **8.6. Tela de Vídeo de Treinamento (Cliente)**
  - Player de vídeo
  - Descrição do vídeo
  - FAQs relacionadas (com minutagem)
  - Conteúdo e aulas seguintes ao lado
  - Comentários (aprovados)
  - Formulário para enviar comentário
  - Indicador de vídeo assistido
  - Marcar como assistido automaticamente

- [ ] **8.7. Tela de Artigo (Cliente)**
  - Título, conteúdo, imagens
  - Comentários (aprovados)
  - Formulário para enviar comentário
  - Artigos relacionados

- [ ] **8.8. Tela "Nossos Serviços" (Cliente)**
  - Cards de serviços
  - Serviços em destaque (personalizados por perfil)
  - Slides/posters
  - Depoimentos de clientes
  - Links para serviços externos (Portal, Sieg, Unicont)

- [ ] **8.9. Tela de Notificações (Cliente)**
  - Lista de notificações receidas
  - Filtros: Lidas/Não lidas, Data
  - Marcar como lida
  - Detalhes da notificação
  - Ações: Voltar, Marcar todas como lidas

- [ ] **8.10. Dashboard Cliente (Pós-Onboarding)**
  - Visualização de dashboard PowerBI
  - Filtros interativos
  - Seções: Fiscal, Demográfico, Regime Tributário
  - Gráficos filtrados por tempo

- [ ] **8.11. Tela de Simulação (Cliente Logado)**
  - Formulário com informações (funcionários, regime, faturamento, atividade, nicho)
  - Listagem de opções de alteração de plano
  - Ou escolher diretamente um plano
  - Contato com FN para fechar novo contrato
  - Contato direto com FN

- [ ] **8.12. Histórico do Onboarding**
  - Linha do tempo do onboarding
  - Todos os fechamentos
  - Documentos enviados
  - Marcos alcançados
  - Data de início e fim
  - Ações: Voltar, Exportar

- [ ] **8.13. Tela de Contato com CS**
  - Informações do CS responsável
  - Botão de WhatsApp
  - E-mail do CS
  - Histórico de interações (opcional)

- [ ] **8.14. Área de Upload (Clientes Não Recorrentes)**
  - Lista de documentos solicitados
  - Upload de arquivos
  - Status de cada documento

- [ ] **8.15. Área de Entrega (Clientes Não Recorrentes)**
  - Lista de entregas realizadas
  - Status de cada entrega
  - Download de arquivos entregues

---

### 🔄 9. TELAS COMPARTILHADAS (3 faltando de 3)

- [ ] **9.1. Perfil do Usuário**
  - Informações pessoais (somente visualização)
  - Edição de senha
  - Configurações de verificação em duas etapas
  - Botões: Salvar, Cancelar

- [ ] **9.2. Tela de Busca Global**
  - Campo de busca
  - Resultados por tipo (clientes, prospects, empresas, etc.)
  - Filtros de tipo
  - Links para resultados

- [ ] **9.3. Tela de Configurações**
  - Configurações globais
  - Preferências do usuário
  - Integrações
  - Botões: Salvar, Cancelar

---

### 🎨 10. MODAIS E COMPONENTES (10 faltando de 10)

- [ ] **10.1. Modal de Confirmação (Salvar/Cancelar)**
  - Mensagem de confirmação
  - Botões: Confirmar, Cancelar
  - Usado em todas as telas de cadastro/edição

- [ ] **10.2. Modal de Seleção de CNPJ**
  - Lista de CNPJs vinculados
  - Seleção de CNPJ
  - Botões: Selecionar, Cancelar

- [ ] **10.3. Modal de Upload de Arquivo**
  - Drag and drop
  - Seleção de arquivo
  - Preview (se aplicável)
  - Validação de tipo e tamanho
  - Botões: Enviar, Cancelar

- [ ] **10.4. Modal de Justificativa (Documento Não Disponível)**
  - Campo de texto para justificativa
  - Botões: Salvar, Cancelar

- [ ] **10.5. Modal de Atribuição em Massa**
  - Lista de itens selecionados
  - Seleção de destinatário (comercial, CS, etc.)
  - Botões: Atribuir, Cancelar

- [ ] **10.6. Modal de Filtros Avançados**
  - Múltiplos campos de filtro
  - Operadores (igual, maior que, menor que, etc.)
  - Botões: Aplicar, Limpar, Cancelar

- [ ] **10.7. Modal de Visualização de Documento**
  - Visualização do arquivo
  - Informações do documento
  - Ações: Aprovar, Reprovar, Download
  - Botão: Fechar

- [ ] **10.8. Modal de Agendamento de Treinamento**
  - Lista de treinamentos disponíveis
  - Dias/horários fixos
  - Seleção de data/hora (mínimo 24h antes)
  - Campo para dúvidas
  - Botões: Agendar, Cancelar

- [ ] **10.9. Modal de Envio de Link**
  - Link gerado (copiável)
  - Seleção de destinatários
  - Botões: Enviar por e-mail, Copiar link, Cancelar

- [ ] **10.10. Modal de Exportação**
  - Seleção de formato (PDF, Excel, CSV)
  - Seleção de campos
  - Filtros aplicados
  - Botões: Exportar, Cancelar

---

## 📊 RESUMO

### Total de Telas: ~150+
### Telas Criadas: 6
### Telas Faltantes: ~144+

### Distribuição de Faltantes:

- **Telas Públicas:** 7 de 9 (78% faltando)
- **Telas de Autenticação:** 4 de 5 (80% faltando)
- **Telas Administrador:** 16 de 18 (89% faltando)
- **Telas Gestão:** 17 de 17 (100% faltando)
- **Telas Comercial:** 9 de 9 (100% faltando)
- **Telas Supervisor:** 12 de 12 (100% faltando)
- **Telas CS:** 8 de 8 (100% faltando)
- **Telas Cliente:** 15 de 15 (100% faltando)
- **Telas Compartilhadas:** 3 de 3 (100% faltando)
- **Modais e Componentes:** 10 de 10 (100% faltando)

---

## 🎯 PRIORIZAÇÃO SUGERIDA

### Fase 1 - Críticas (Alta Prioridade)
1. Telas de Autenticação restantes (4)
2. Telas Administrador essenciais (8-10)
3. Telas do Cliente principais (5-7)
4. Modais básicos (3-4)

### Fase 2 - Importantes (Média Prioridade)
5. Telas Públicas restantes (7)
6. Telas de Gestão principais (8-10)
7. Telas de Comercial (5-6)
8. Telas de Supervisor principais (6-8)

### Fase 3 - Complementares (Baixa Prioridade)
9. Telas restantes de todos os perfis
10. Modais e componentes adicionais
11. Telas de CS
12. Telas de clientes não recorrentes

---

**Última atualização:** 2025-01-27



