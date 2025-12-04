# Lista Completa de Telas - Plataforma FN

**Data:** 2025-01-27  
**Baseado em:** Mapa de Requisitos v5.0 e Mapa Mental

---

## 📋 ÍNDICE

1. [Telas Públicas (Não Autenticadas)](#1-telas-públicas-não-autenticadas)
2. [Telas de Autenticação](#2-telas-de-autenticação)
3. [Telas do Perfil Administrador (Adm)](#3-telas-do-perfil-administrador-adm)
4. [Telas do Perfil Gestão (GS)](#4-telas-do-perfil-gestão-gs)
5. [Telas do Perfil Comercial (CM)](#5-telas-do-perfil-comercial-cm)
6. [Telas do Perfil Supervisor de Departamento (SD)](#6-telas-do-perfil-supervisor-de-departamento-sd)
7. [Telas do Perfil Sucesso do Cliente (CS)](#7-telas-do-perfil-sucesso-do-cliente-cs)
8. [Telas do Perfil Cliente (CL)](#8-telas-do-perfil-cliente-cl)
9. [Telas Compartilhadas](#9-telas-compartilhadas)
10. [Modais e Componentes](#10-modais-e-componentes)

---

## 1. TELAS PÚBLICAS (NÃO AUTENTICADAS)

### 1.1. Tela Inicial / Home Pública
- **Descrição:** Tela inicial para usuários não logados (prospects)
- **Funcionalidades:**
  - Apresentação institucional interativa (vídeo, imagens, textos)
  - Botão "Simule o seu plano FN"
  - Botão de contato via WhatsApp
  - Acesso a treinamentos públicos
  - Acesso a "Nossos Serviços"
  - Checklist de Onboarding Antecipado
  - Banners institucionais

### 1.2. Tela de Simulação de Planos (Pública)
- **Descrição:** Questionário de simulação para prospects
- **Funcionalidades:**
  - Formulário com perguntas sobre:
    - Tem CNPJ?
    - Vai abrir empresa?
    - Trocar de contador?
    - Atividade (CNAE)
    - Faturamento
    - Regime tributário
    - Quantidade de funcionários
    - Informações do nicho de atividade
  - Validação de restrições CNAE/CNPJ
  - Exibição de planos sugeridos (sem valores ou "a partir de...")
  - Formulário de contato para FN entrar em contato

### 1.3. Tela de Resultado da Simulação (Pública)
- **Descrição:** Exibe planos sugeridos após simulação
- **Funcionalidades:**
  - Lista de planos indicados (sem valores)
  - Formulário de dados de contato
  - Botão para enviar dados para FN

### 1.4. Tela de Contato (Pública)
- **Descrição:** Formulário para prospects entrarem em contato
- **Funcionalidades:**
  - Campos: Nome, E-mail, Telefone, CPF, Mensagem
  - Integração com WhatsApp

### 1.5. Tela de Treinamentos (Pública)
- **Descrição:** Treinamentos disponíveis para não logados
- **Funcionalidades:**
  - Lista de vídeos públicos
  - Lista de artigos públicos
  - Perguntas Frequentes
  - Filtros por categoria/módulo

### 1.6. Tela de Vídeo de Treinamento (Pública)
- **Descrição:** Visualização de vídeo de treinamento
- **Funcionalidades:**
  - Player de vídeo
  - Descrição do vídeo
  - FAQs relacionadas ao vídeo (com minutagem)
  - Comentários (aprovados)
  - Conteúdo e aulas seguintes

### 1.7. Tela de Artigo (Pública)
- **Descrição:** Visualização de artigo
- **Funcionalidades:**
  - Título, conteúdo, imagens
  - Comentários (aprovados)
  - Artigos relacionados

### 1.8. Tela "Nossos Serviços" (Pública)
- **Descrição:** Apresentação dos serviços do Grupo FN
- **Funcionalidades:**
  - Cards de serviços
  - Serviços em destaque
  - Slides/posters
  - Depoimentos de clientes
  - Links para serviços externos (Portal, Sieg, Unicont)

### 1.9. Tela de Checklist de Onboarding Antecipado (Pública)
- **Descrição:** Informações sobre processo de onboarding
- **Funcionalidades:**
  - Lista de documentos necessários
  - Informações sobre o processo
  - Etapas do onboarding
  - Contatos do Grupo FN

---

## 2. TELAS DE AUTENTICAÇÃO

### 2.1. Tela de Login
- **Descrição:** Autenticação de usuários
- **Funcionalidades:**
  - Campos: E-mail, Senha
  - Opção de verificação em duas etapas
  - Link "Esqueci minha senha"
  - Validação de credenciais

### 2.2. Tela de Recuperação de Senha
- **Descrição:** Solicitação de recuperação de senha
- **Funcionalidades:**
  - Campo: E-mail
  - Envio de link por e-mail

### 2.3. Tela de Redefinição de Senha
- **Descrição:** Definição de nova senha
- **Funcionalidades:**
  - Campos: Nova senha, Confirmar senha
  - Validação de token do link

### 2.4. Tela de Primeiro Acesso / Definição de Senha
- **Descrição:** Definição de senha inicial
- **Funcionalidades:**
  - Campos: Nova senha, Confirmar senha
  - Validação de token do link enviado por e-mail

### 2.5. Tela de Verificação em Duas Etapas
- **Descrição:** Autenticação de dois fatores
- **Funcionalidades:**
  - Campo para código de verificação
  - Opção de reenviar código

---

## 3. TELAS DO PERFIL ADMINISTRADOR (ADM)

### 3.1. Dashboard Administrador
- **Descrição:** Painel principal com métricas
- **Funcionalidades:**
  - **Simulações:**
    - Quantidade de simulações por prospects
    - Quantidade de simulações por clientes (Digital, Premium, Standard)
  - **Clientes:**
    - Quantidade de clientes por tipo de contrato (Digital, Premium, Standard)
  - Filtros por tempo (padrão: mês vigente)
  - Filtros por CNAE, Segmentação, Honorário, Regime Tributário
  - Links clicáveis para listagens

### 3.2. Lista de Usuários
- **Descrição:** Listagem de todos os usuários
- **Funcionalidades:**
  - Colunas: Nome, Setor, E-mail, Permissões, Status
  - Barra de busca
  - Filtros: Setor, Status, Permissões
  - Padrão: apenas usuários ativos
  - Botão "Novo Usuário"
  - Ações: Editar, Visualizar, Desativar

### 3.3. Cadastro/Edição de Usuário
- **Descrição:** Formulário de criação/edição de usuário
- **Funcionalidades:**
  - Campos: Nome, Setor (lista suspensa), E-mail (com validação), Permissões
  - Botões: Salvar, Cancelar
  - Modal de confirmação

### 3.4. Lista de Clientes
- **Descrição:** Listagem de clientes
- **Funcionalidades:**
  - Colunas: Nome, E-mail, Telefone, Endereço (Logradouro, UF, CEP), CNPJs vinculados, Tipo de contrato, Simulação (respostas e resultado), Status
  - Barra de busca
  - Filtros: UF, Status, Tipo de Contrato, Resultado de simulação, Status de simulação, Exceção
  - Padrão: apenas clientes ativos
  - Botão "Novo Cliente"
  - Ações: Editar, Visualizar, Ver histórico de simulações

### 3.5. Cadastro/Edição de Cliente
- **Descrição:** Formulário de criação/edição de cliente
- **Funcionalidades:**
  - Campos: Nome, E-mail (com validação), CPF, CNPJs (lista suspensa com pesquisa), Exceção ao preencher simulação, Tipo de contrato
  - Botões: Salvar, Cancelar
  - Modal de confirmação

### 3.6. Detalhes do Cliente
- **Descrição:** Visualização completa de um cliente
- **Funcionalidades:**
  - Informações completas do cliente
  - Lista de empresas vinculadas
  - Histórico de simulações por empresa
  - Ações: Editar, Voltar

### 3.7. Lista de Empresas
- **Descrição:** Listagem de empresas cadastradas
- **Funcionalidades:**
  - Colunas: Razão Social, CNPJ, CNAE, UF, Regime Tributário, Exceção
  - Barra de busca
  - Filtros: CNAE, UF, Regime Tributário, Exceção (CNAE ou CNPJ)
  - Seleção em massa
  - Ação: Marcar como exceção em massa

### 3.8. Lista de Prospects
- **Descrição:** Listagem de prospects
- **Funcionalidades:**
  - Colunas: Nome, E-mail, Telefone, Endereço, Simulação (respostas e resultado)
  - Barra de busca
  - Filtros: Resultado de simulação, Status de simulação, UF
  - Botão "Novo Prospect"
  - Ações: Editar, Visualizar, Ver histórico de simulações

### 3.9. Cadastro/Edição de Prospect
- **Descrição:** Formulário de criação/edição de prospect
- **Funcionalidades:**
  - Campos: Nome, E-mail (com validação), Telefone, CPF, Simulação (preencher simulação)
  - Botões: Salvar, Cancelar
  - Modal de confirmação

### 3.10. Detalhes do Prospect
- **Descrição:** Visualização completa de um prospect
- **Funcionalidades:**
  - Informações completas do prospect
  - Histórico de simulações
  - Ações: Editar, Voltar

### 3.11. Lista de Questionários
- **Descrição:** Listagem de questionários
- **Funcionalidades:**
  - Colunas: Nome, Tipo, Status, Data de criação
  - Filtros: Tipo, Status
  - Botão "Novo Questionário"
  - Ações: Editar, Visualizar, Duplicar, Excluir

### 3.12. Cadastro/Edição de Questionário
- **Descrição:** Formulário de criação/edição de questionário
- **Funcionalidades:**
  - Campos: Nome, Tipo (Simulação para Prospects, Simulação para Clientes, Pesquisa de Satisfação), Descrição, Status
  - Lista de perguntas vinculadas
  - Botão "Adicionar Pergunta"
  - Botões: Salvar, Cancelar

### 3.13. Cadastro/Edição de Pergunta
- **Descrição:** Formulário de criação/edição de pergunta
- **Funcionalidades:**
  - Campos: Texto da pergunta, Tipo (Texto longo, Escolha Única texto, Escolha Única número, Múltipla Escolha), Ordem, Obrigatória, Status
  - Lista de opções de resposta (se aplicável)
  - Campo de peso para cada opção
  - Botões: Salvar, Cancelar

### 3.14. Lista de Planos
- **Descrição:** Listagem de planos
- **Funcionalidades:**
  - Colunas: Nome, Preço, Pontuação mínima, Status
  - Filtros: Status
  - Botão "Novo Plano"
  - Ações: Editar, Visualizar, Excluir

### 3.15. Cadastro/Edição de Plano
- **Descrição:** Formulário de criação/edição de plano
- **Funcionalidades:**
  - Campos: Nome do plano, Preço, Funcionalidades (separadas por "," ou ";"), Documentos necessários (separadas por "," ou ";"), Tempo estimado de onboarding, Pontuação mínima, Status
  - Botões: Salvar, Cancelar
  - Modal de confirmação

### 3.16. Relatório de Auditoria de Planos
- **Descrição:** Relatório de alterações nos planos
- **Funcionalidades:**
  - Filtros: Período de tempo
  - Colunas: Usuário que alterou, Data de alteração, Campo editado, Valor anterior, Valor novo
  - Exportação em PDF/Excel
  - Botão "Gerar Relatório"

### 3.17. Lista de Status Customizados
- **Descrição:** Listagem de status configuráveis
- **Funcionalidades:**
  - Colunas: Nome, Finalidade, Cor, Ativo
  - Filtros: Finalidade, Ativo
  - Botão "Novo Status"
  - Ações: Editar, Visualizar, Excluir

### 3.18. Cadastro/Edição de Status Customizado
- **Descrição:** Formulário de criação/edição de status
- **Funcionalidades:**
  - Campos: Nome, Finalidade (prospects, clientes, onboarding, etc.), Cor, Ativo
  - Lista de usuários com permissão para usar o status
  - Botões: Salvar, Cancelar

---

## 4. TELAS DO PERFIL GESTÃO (GS)

### 4.1. Dashboard Gestão (PowerBI)
- **Descrição:** Dashboard embutido do PowerBI
- **Funcionalidades:**
  - Visualização de dashboard PowerBI
  - Filtros interativos

### 4.2. Lista de Prospects (GS)
- **Descrição:** Mesma funcionalidade de Adm-14, Adm-15, Adm-16, Adm-17
- **Referência:** Ver seção 3.8, 3.9, 3.10

### 4.3. Lista de Clientes (GS)
- **Descrição:** Mesma funcionalidade de Adm-8, Adm-9, Adm-10
- **Referência:** Ver seção 3.4, 3.5, 3.6

### 4.4. Lista de Empresas (GS)
- **Descrição:** Mesma funcionalidade de Adm-11, Adm-12, Adm-13
- **Referência:** Ver seção 3.7

### 4.5. Edição de Planos (GS)
- **Descrição:** Edição de planos existentes
- **Funcionalidades:**
  - Mesmos campos do cadastro (3.15)
  - Apenas edição (sem criar novos)

### 4.6. Lista de Notificações
- **Descrição:** Listagem de notificações criadas
- **Funcionalidades:**
  - Colunas: Título, Data de envio, Status
  - Filtros: Status, Data
  - Botão "Nova Notificação"
  - Ações: Editar, Visualizar, Enviar, Excluir

### 4.7. Cadastro/Edição de Notificação
- **Descrição:** Formulário de criação/edição de notificação
- **Funcionalidades:**
  - Campos: Título, Mensagem
  - Destinatários:
    - Todos os clientes
    - Clientes com determinado CNAE
    - Clientes de determinado Regime tributário
  - Agendamento:
    - Envio imediato ou agendado
    - Até 3 mensagens em diferentes períodos (ex: 15 dias antes, 7 dias antes, na data)
  - Canais: Sistema, E-mail, WhatsApp
  - Botões: Salvar, Cancelar, Enviar

### 4.8. Gestão de Treinamentos
- **Descrição:** Menu principal de gestão de treinamentos
- **Funcionalidades:**
  - Links para:
    - Upload de vídeos
    - Cadastro de FAQs
    - Cadastro de artigos
    - Gestão de slides/posters
    - Gestão de comentários

### 4.9. Lista de Vídeos
- **Descrição:** Listagem de vídeos de treinamento
- **Funcionalidades:**
  - Colunas: Título, Descrição, Ordem sequência, Exclusivo cliente, Status
  - Filtros: Status, Exclusivo cliente
  - Botão "Novo Vídeo"
  - Ações: Editar, Visualizar, Excluir

### 4.10. Cadastro/Edição de Vídeo
- **Descrição:** Formulário de criação/edição de vídeo
- **Funcionalidades:**
  - Campos: Título, Descrição, URL do vídeo, Duração (segundos), Ordem sequência, Exclusivo cliente, Status
  - Upload de vídeo
  - Botões: Salvar, Cancelar

### 4.11. Lista de Perguntas Frequentes
- **Descrição:** Listagem de FAQs
- **Funcionalidades:**
  - Colunas: Pergunta, Vídeo relacionado, Minutagem, Ordem, Status
  - Filtros: Vídeo, Status
  - Botão "Nova FAQ"
  - Ações: Editar, Visualizar, Excluir

### 4.12. Cadastro/Edição de FAQ
- **Descrição:** Formulário de criação/edição de FAQ
- **Funcionalidades:**
  - Campos: Pergunta, Resposta, Vídeo relacionado (opcional), Minutagem (se relacionado a vídeo), Ordem, Status
  - Botões: Salvar, Cancelar

### 4.13. Lista de Artigos
- **Descrição:** Listagem de artigos
- **Funcionalidades:**
  - Colunas: Título, Categoria, Exclusivo cliente, Visualizações, Status
  - Filtros: Status, Exclusivo cliente, Categoria
  - Botão "Novo Artigo"
  - Ações: Editar, Visualizar, Excluir

### 4.14. Cadastro/Edição de Artigo
- **Descrição:** Formulário de criação/edição de artigo
- **Funcionalidades:**
  - Campos: Título, Conteúdo (rich text), Imagem de capa, Exclusivo cliente, Categoria, Status
  - Editor de texto rico
  - Upload de imagens
  - Botões: Salvar, Cancelar

### 4.15. Lista de Slides/Posters
- **Descrição:** Listagem de slides/posters
- **Funcionalidades:**
  - Colunas: Título, Período de exibição, Status
  - Filtros: Status
  - Botão "Novo Slide"
  - Ações: Editar, Visualizar, Excluir

### 4.16. Cadastro/Edição de Slide/Poster
- **Descrição:** Formulário de criação/edição de slide
- **Funcionalidades:**
  - Campos: Título, Descrição
  - Upload de imagem
  - Edição de texto:
    - Posição X e Y
    - Transparência
    - Cor de fonte
    - Cor de fundo
  - Link de destino
  - Período de exibição:
    - Data início
    - Data fim
    - Permanente
  - Botões: Salvar, Cancelar

### 4.17. Gestão de Comentários em Vídeos
- **Descrição:** Listagem de comentários pendentes de aprovação
- **Funcionalidades:**
  - Colunas: Vídeo, Autor, Comentário, Data, Status
  - Filtros: Vídeo, Status
  - Ações: Aprovar, Reprovar, Visualizar

---

## 5. TELAS DO PERFIL COMERCIAL (CM)

### 5.1. Dashboard Comercial
- **Descrição:** Painel principal com indicadores comerciais
- **Funcionalidades:**
  - **Indicadores:**
    - Quantidade de prospects atribuídos ao usuário
    - Quantidade de clientes atribuídos ao usuário
    - Quantidade de clientes por contrato
    - Quantidade de clientes por regime tributário
    - Quantidade de simulações realizadas por clientes (pendentes de resposta)
    - Quantidade de simulações realizadas por prospects (pendentes de resposta)
  - **Indicadores extras (para permissão especial):**
    - Prospects sem comercial responsável (destaque se > 0)
    - Clientes sem comercial responsável (destaque se > 0)
  - Filtros: Tempo, Cliente, Prospect, Usuário comercial (se tiver permissão)
  - Links clicáveis para listagens

### 5.2. Lista de Prospects (CM)
- **Descrição:** Mesma funcionalidade de Adm-14, Adm-15, Adm-16, Adm-17
- **Funcionalidades Extras:**
  - Preencher simulação para prospects que ainda não realizaram
  - Atribuir prospect a comercial (se tiver permissão)
- **Referência:** Ver seção 3.8, 3.9, 3.10

### 5.3. Lista de Clientes (CM)
- **Descrição:** Mesma funcionalidade de Adm-8, Adm-9, Adm-10
- **Referência:** Ver seção 3.4, 3.5, 3.6

### 5.4. Dashboard PowerBI do Cliente
- **Descrição:** Dashboard embutido do PowerBI para cliente específico
- **Funcionalidades:**
  - Visualização de dashboard PowerBI do cliente selecionado
  - Filtros interativos

### 5.5. Lista de Empresas (CM)
- **Descrição:** Mesma funcionalidade de Adm-11, Adm-12, Adm-13
- **Referência:** Ver seção 3.7

### 5.6. Lista de Simulações
- **Descrição:** Listagem de simulações realizadas
- **Funcionalidades:**
  - **Simulações de Clientes:**
    - Colunas: Tipo, Nome de contato, CPF/CNPJ, Botão WhatsApp, Status
  - **Simulações de Prospects:**
    - Colunas: Tipo, Nome de contato, CPF/CNPJ, Botão WhatsApp, Status
  - Filtros: Tipo, Status, Cliente/Prospect
  - Ações: Visualizar detalhes, Editar, Enviar para 4C

### 5.7. Detalhes da Simulação
- **Descrição:** Visualização completa de uma simulação
- **Funcionalidades:**
  - Informações do questionário respondido
  - Respostas dadas
  - Pontuação total
  - Planos sugeridos
  - Status de sincronização com 4C
  - Ações: Editar, Enviar para 4C, Voltar

### 5.8. Preencher Simulação para Prospect
- **Descrição:** Formulário para preencher simulação em nome do prospect
- **Funcionalidades:**
  - Mesmo formulário da simulação pública
  - Salvar como simulação do prospect
  - Enviar para 4C automaticamente

### 5.9. Atribuição de Prospects/Clientes (Permissão Especial)
- **Descrição:** Tela para atribuir prospects e clientes a comerciais
- **Funcionalidades:**
  - Lista de prospects sem comercial
  - Lista de clientes sem comercial
  - Seleção múltipla
  - Atribuição em massa a comercial
  - Visualização de carteira de cada comercial

---

## 6. TELAS DO PERFIL SUPERVISOR DE DEPARTAMENTO (SD)

### 6.1. Dashboard Supervisor de Departamento
- **Descrição:** Painel principal com indicadores de onboarding
- **Funcionalidades:**
  - **Indicadores:**
    - Quantidade de clientes em onboarding
    - Quantidade de clientes em onboarding (< 50% finalizado)
    - Quantidade de clientes em onboarding (50-100% finalizado)
    - Quantidade de onboardings finalizados
  - Filtros: Data, Progresso, Tipo de contrato, Regime tributário, Status
  - Links clicáveis para listagens

### 6.2. Lista de Clientes em Onboarding
- **Descrição:** Listagem de empresas em processo de onboarding
- **Funcionalidades:**
  - Colunas: Nome do cliente, Razão Social, Tipo de Contrato, CNPJ, Data inicial do onboarding, Etapa do Onboarding, Progresso
  - Filtros: Tipo de contrato, Regime tributário, Status, Progresso
  - Ações: Visualizar detalhes, Gerenciar onboarding

### 6.3. Gestão de Onboarding da Empresa
- **Descrição:** Tela principal de gestão do onboarding de uma empresa
- **Funcionalidades:**
  - Informações da empresa
  - Lista de fechamentos
  - Progresso geral
  - Ações:
    - Criar nova etapa de onboarding
    - Definir onboarding como encerrado
    - Atribuir CS responsável
    - Definir marcos de entregas
    - Aprovar/reprovar documentos

### 6.4. Criar/Editar Etapa de Onboarding
- **Descrição:** Formulário de criação/edição de etapa
- **Funcionalidades:**
  - Campos: Nome, Descrição, Ordem, Status
  - Lista de documentos necessários
  - Botões: Salvar, Cancelar

### 6.5. Lista de Links de Upload
- **Descrição:** Listagem de links gerados para upload de documentos
- **Funcionalidades:**
  - Colunas: Nome do cliente, Razão Social, CNPJ, E-mail, Último link gerado (com opção de copiar), Status do link
  - Filtros: Status, Empresa
  - Botão "Criar Novo Link"
  - Ações: Editar (apenas links ativos), Visualizar, Copiar link

### 6.6. Criar/Editar Link de Upload
- **Descrição:** Formulário de criação/edição de link
- **Funcionalidades:**
  - Selecionar empresa
  - Selecionar contatos que receberão o link
  - Selecionar documentos que serão anexados
  - Data de validade
  - Status (ativo/inativo)
  - Botões: Salvar, Cancelar, Enviar por e-mail
  - Validação: Links inativos não podem ser editados

### 6.7. Aprovação de Documentos
- **Descrição:** Listagem de documentos pendentes de aprovação
- **Funcionalidades:**
  - Colunas: Empresa, Fechamento, Documento, Enviado por, Data de envio, Status
  - Filtros: Empresa, Fechamento, Status
  - Ações: Aprovar, Reprovar, Visualizar documento

### 6.8. Definir Marcos de Entrega
- **Descrição:** Configuração de marcos para envio de notificações
- **Funcionalidades:**
  - Lista de marcos configurados
  - Criar novo marco
  - Editar marco existente
  - Associar notificações aos marcos

### 6.9. Atribuição de CS Responsável
- **Descrição:** Atribuição de CS para empresas
- **Funcionalidades:**
  - Lista de empresas
  - Seleção múltipla
  - Atribuição em massa a CS
  - Visualização de CS atual

### 6.10. Gestão de Serviços em Destaque
- **Descrição:** Configuração de serviços destacados
- **Funcionalidades:**
  - Lista de serviços
  - Marcar/desmarcar como destaque
  - Ordem de exibição
  - Filtros por perfil de cliente

### 6.11. Gestão de Depoimentos
- **Descrição:** Listagem e gestão de depoimentos
- **Funcionalidades:**
  - Colunas: Nome do cliente, Empresa, Avaliação, Ordem, Status
  - Filtros: Status
  - Botão "Novo Depoimento"
  - Ações: Editar, Visualizar, Excluir

### 6.12. Cadastro/Edição de Depoimento
- **Descrição:** Formulário de criação/edição de depoimento
- **Funcionalidades:**
  - Campos: Nome do cliente, Empresa, Cargo, Foto, Depoimento (texto), Avaliação (1-5), Ordem, Status
  - Upload de foto
  - Botões: Salvar, Cancelar

---

## 7. TELAS DO PERFIL SUCESSO DO CLIENTE (CS)

### 7.1. Dashboard CS
- **Descrição:** Painel principal com indicadores de sucesso do cliente
- **Funcionalidades:**
  - **Indicadores:**
    - Resultado de pesquisas de satisfação no onboarding
    - Resultado de pesquisas de satisfação fora do onboarding
    - Quantidade de contatos (reativos e proativos)
    - Frequência de contatos (reativos e proativos)
    - Churn da carteira do CS
  - Filtros: Período, Cliente
  - Links clicáveis para detalhes

### 7.2. Lista de Empresas (CS)
- **Descrição:** Mesma funcionalidade de Adm-11, Adm-12, Adm-13
- **Funcionalidades Extras:**
  - Cadastrar informações de relacionamento
  - Exportar relatório em .xlsx
- **Referência:** Ver seção 3.7

### 7.3. Cadastro de Informações de Relacionamento
- **Descrição:** Formulário para cadastrar dados adicionais
- **Funcionalidades:**
  - Campos: Grupo, Dados da Saída, Observações
  - Vinculado à empresa
  - Botões: Salvar, Cancelar

### 7.4. Exportação de Relatório
- **Descrição:** Geração de relatório Excel
- **Funcionalidades:**
  - Seleção de empresas
  - Seleção de campos a exportar
  - Incluir informações de relacionamento
  - Botão "Exportar .xlsx"

### 7.5. Lista de Clientes (CS)
- **Descrição:** Mesma funcionalidade de Adm-8, Adm-9, Adm-10 e CM-9
- **Referência:** Ver seção 3.4, 3.5, 3.6, 5.4

### 7.6. Lista de Pesquisas de Satisfação
- **Descrição:** Listagem de pesquisas enviadas
- **Funcionalidades:**
  - Colunas: Cliente, Empresa, Questionário, Data de envio, Data de resposta, Pontuação, Status
  - Filtros: Cliente, Status, Período
  - Botão "Nova Pesquisa"
  - Ações: Visualizar respostas, Reenviar

### 7.7. Enviar Pesquisa de Satisfação
- **Descrição:** Formulário para enviar pesquisa
- **Funcionalidades:**
  - Selecionar questionário (tipo: Pesquisa de Satisfação)
  - Selecionar cliente/empresa
  - Selecionar momento (onboarding ou pós-onboarding)
  - Data de envio
  - Botões: Enviar, Cancelar

### 7.8. Visualização de Respostas da Pesquisa
- **Descrição:** Detalhamento das respostas de uma pesquisa
- **Funcionalidades:**
  - Informações do cliente
  - Questionário respondido
  - Respostas dadas
  - Pontuação total
  - Data de resposta
  - Ações: Exportar, Voltar

---

## 8. TELAS DO PERFIL CLIENTE (CL)

### 8.1. Tutorial de Primeiro Acesso
- **Descrição:** Tutorial interativo com mascote
- **Funcionalidades:**
  - Apresentação de cada funcionalidade
  - Mascote do Grupo FN
  - Opção de pular (skip)
  - Opção de repassar pelo tutorial

### 8.2. Tela Inicial do Cliente (Onboarding)
- **Descrição:** Tela principal durante onboarding
- **Funcionalidades:**
  - Barra de progressão geral (porcentagem)
  - Seletor de CNPJ (se tiver múltiplos)
  - **Fechamentos Finalizados (lado esquerdo):**
    - Cards de fechamentos concluídos
    - Barra de progresso individual
  - **Fechamentos Abertos (lado direito):**
    - Cards de fechamentos em andamento
    - Documentos pendentes para upload
    - Barra de progresso individual
    - Prazo por indicação visual
    - Alertas de prazo
  - Clicar no fechamento para ver detalhes
  - Notificações e parabenizações
  - Botão de contato com CS via WhatsApp

### 8.3. Detalhes do Fechamento
- **Descrição:** Visualização detalhada de um fechamento
- **Funcionalidades:**
  - Informações do fechamento
  - Lista de documentos necessários
  - Status de cada documento (pendente, em análise, concluído)
  - Upload de documentos
  - Opção de marcar documento como "não tenho" com justificativa
  - Progresso do fechamento
  - Ações: Voltar, Upload

### 8.4. Tela de Upload de Documentos
- **Descrição:** Upload de documentos via link
- **Funcionalidades:**
  - Tutorial na primeira vez (importância e quando indisponível)
  - Lista de documentos solicitados
  - Upload de arquivos
  - Status de cada documento
  - Validação de link (ativo/expirado)
  - Mensagem se link não gerado ou expirado
  - Botões: Enviar, Cancelar

### 8.5. Tela de Treinamentos (Cliente)
- **Descrição:** Acesso a treinamentos
- **Funcionalidades:**
  - Lista de vídeos disponíveis
  - Lista de artigos disponíveis
  - Perguntas Frequentes
  - Filtros por categoria/módulo
  - Indicador de vídeos assistidos

### 8.6. Tela de Vídeo de Treinamento (Cliente)
- **Descrição:** Visualização de vídeo
- **Funcionalidades:**
  - Player de vídeo
  - Descrição do vídeo
  - FAQs relacionadas (com minutagem indicando onde no vídeo)
  - Conteúdo e aulas seguintes ao lado
  - Comentários (aprovados)
  - Formulário para enviar comentário
  - Indicador de vídeo assistido
  - Marcar como assistido automaticamente

### 8.7. Tela de Artigo (Cliente)
- **Descrição:** Visualização de artigo
- **Funcionalidades:**
  - Título, conteúdo, imagens
  - Comentários (aprovados)
  - Formulário para enviar comentário
  - Artigos relacionados

### 8.8. Tela "Nossos Serviços" (Cliente)
- **Descrição:** Apresentação dos serviços
- **Funcionalidades:**
  - Cards de serviços
  - Serviços em destaque (personalizados por perfil)
  - Slides/posters
  - Depoimentos de clientes
  - Links para serviços externos (Portal, Sieg, Unicont)

### 8.9. Tela de Notificações (Cliente)
- **Descrição:** Central de notificações
- **Funcionalidades:**
  - Lista de notificações receidas
  - Filtros: Lidas/Não lidas, Data
  - Marcar como lida
  - Detalhes da notificação
  - Ações: Voltar, Marcar todas como lidas

### 8.10. Dashboard Cliente (Pós-Onboarding)
- **Descrição:** Dashboard PowerBI embutido
- **Funcionalidades:**
  - Visualização de dashboard PowerBI
  - Filtros interativos
  - Seções: Fiscal, Demográfico, Regime Tributário
  - Gráficos filtrados por tempo

### 8.11. Tela de Simulação (Cliente Logado)
- **Descrição:** Simulação de planos para clientes
- **Funcionalidades:**
  - Formulário com informações:
    - Quantidade de funcionários
    - Regime tributário
    - Faturamento
    - Atividade
    - Informações do nicho de atividade
  - Listagem de opções de alteração de plano
  - Ou escolher diretamente um plano
  - Contato com FN para fechar novo contrato
  - Contato direto com FN

### 8.12. Histórico do Onboarding
- **Descrição:** Visualização do histórico completo
- **Funcionalidades:**
  - Linha do tempo do onboarding
  - Todos os fechamentos
  - Documentos enviados
  - Marcos alcançados
  - Data de início e fim
  - Ações: Voltar, Exportar

### 8.13. Tela de Contato com CS
- **Descrição:** Interface para contatar CS
- **Funcionalidades:**
  - Informações do CS responsável
  - Botão de WhatsApp
  - E-mail do CS
  - Histórico de interações (opcional)

### 8.14. Área de Upload (Clientes Não Recorrentes)
- **Descrição:** Upload de documentação para clientes pontuais
- **Funcionalidades:**
  - Lista de documentos solicitados
  - Upload de arquivos
  - Status de cada documento

### 8.15. Área de Entrega (Clientes Não Recorrentes)
- **Descrição:** Visualização de entregas
- **Funcionalidades:**
  - Lista de entregas realizadas
  - Status de cada entrega
  - Download de arquivos entregues

---

## 9. TELAS COMPARTILHADAS

### 9.1. Perfil do Usuário
- **Descrição:** Visualização e edição do próprio perfil
- **Funcionalidades:**
  - Informações pessoais (somente visualização)
  - Edição de senha
  - Configurações de verificação em duas etapas
  - Botões: Salvar, Cancelar

### 9.2. Tela de Busca Global
- **Descrição:** Busca geral no sistema
- **Funcionalidades:**
  - Campo de busca
  - Resultados por tipo (clientes, prospects, empresas, etc.)
  - Filtros de tipo
  - Links para resultados

### 9.3. Tela de Configurações
- **Descrição:** Configurações gerais do sistema
- **Funcionalidades:**
  - Configurações globais
  - Preferências do usuário
  - Integrações
  - Botões: Salvar, Cancelar

---

## 10. MODAIS E COMPONENTES

### 10.1. Modal de Confirmação (Salvar/Cancelar)
- **Descrição:** Confirmação antes de salvar ou cancelar ação
- **Funcionalidades:**
  - Mensagem de confirmação
  - Botões: Confirmar, Cancelar
  - Usado em todas as telas de cadastro/edição

### 10.2. Modal de Seleção de CNPJ
- **Descrição:** Seletor de CNPJ quando cliente tem múltiplos
- **Funcionalidades:**
  - Lista de CNPJs vinculados
  - Seleção de CNPJ
  - Botões: Selecionar, Cancelar

### 10.3. Modal de Upload de Arquivo
- **Descrição:** Upload de documentos
- **Funcionalidades:**
  - Drag and drop
  - Seleção de arquivo
  - Preview (se aplicável)
  - Validação de tipo e tamanho
  - Botões: Enviar, Cancelar

### 10.4. Modal de Justificativa (Documento Não Disponível)
- **Descrição:** Justificativa quando cliente não tem documento
- **Funcionalidades:**
  - Campo de texto para justificativa
  - Botões: Salvar, Cancelar

### 10.5. Modal de Atribuição em Massa
- **Descrição:** Atribuição de múltiplos itens
- **Funcionalidades:**
  - Lista de itens selecionados
  - Seleção de destinatário (comercial, CS, etc.)
  - Botões: Atribuir, Cancelar

### 10.6. Modal de Filtros Avançados
- **Descrição:** Filtros complexos
- **Funcionalidades:**
  - Múltiplos campos de filtro
  - Operadores (igual, maior que, menor que, etc.)
  - Botões: Aplicar, Limpar, Cancelar

### 10.7. Modal de Visualização de Documento
- **Descrição:** Preview de documento enviado
- **Funcionalidades:**
  - Visualização do arquivo
  - Informações do documento
  - Ações: Aprovar, Reprovar, Download
  - Botão: Fechar

### 10.8. Modal de Agendamento de Treinamento
- **Descrição:** Agendamento de treinamento ao vivo
- **Funcionalidades:**
  - Lista de treinamentos disponíveis
  - Dias/horários fixos
  - Seleção de data/hora (mínimo 24h antes)
  - Campo para dúvidas
  - Botões: Agendar, Cancelar

### 10.9. Modal de Envio de Link
- **Descrição:** Envio de link por e-mail
- **Funcionalidades:**
  - Link gerado (copiável)
  - Seleção de destinatários
  - Botões: Enviar por e-mail, Copiar link, Cancelar

### 10.10. Modal de Exportação
- **Descrição:** Configuração de exportação
- **Funcionalidades:**
  - Seleção de formato (PDF, Excel, CSV)
  - Seleção de campos
  - Filtros aplicados
  - Botões: Exportar, Cancelar

---

## 📊 RESUMO ESTATÍSTICO

### Total de Telas Identificadas: **~150+ telas**

**Distribuição:**
- Telas Públicas: 9
- Telas de Autenticação: 5
- Telas Administrador: 18
- Telas Gestão: 17
- Telas Comercial: 9
- Telas Supervisor de Departamento: 12
- Telas Sucesso do Cliente: 8
- Telas Cliente: 15
- Telas Compartilhadas: 3
- Modais e Componentes: 10

### Observações Importantes:

1. **Telas Compartilhadas:** Algumas telas são compartilhadas entre perfis (ex: Lista de Clientes, Lista de Empresas), mas com permissões diferentes.

2. **Telas de Detalhes:** Muitas listagens têm telas de detalhes correspondentes.

3. **Telas de Formulário:** Cada entidade principal tem telas de cadastro e edição.

4. **Dashboards:** Cada perfil tem seu próprio dashboard com indicadores específicos.

5. **Integrações Externas:** Algumas telas embutem conteúdo externo (PowerBI, 4C).

6. **Responsividade:** Todas as telas devem ser responsivas para mobile e desktop.

7. **Acessibilidade:** Todas as telas devem seguir padrões de acessibilidade.

---

**Fim do Documento**

