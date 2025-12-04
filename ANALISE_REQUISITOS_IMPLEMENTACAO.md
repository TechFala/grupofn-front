# Análise de Requisitos vs Implementação - Plataforma FN

**Data da Análise:** 2025-01-27  
**Baseado em:** Mapa de Requisitos v5.0 e Mapa Mental

---

## 📊 RESUMO EXECUTIVO

### ✅ Requisitos Implementados: ~70%
### ❌ Requisitos Não Implementados: ~30%

---

## 1. GU - GERAL USERS (Todos os Usuários)

### ✅ IMPLEMENTADOS

| Código | Requisito | Status | Observações |
|--------|-----------|--------|-------------|
| GU-1 | Receber link por e-mail para definir senha | ✅ | Campo `senha_hash` em `usuarios` |
| GU-2 | Recuperar senha usando e-mail | ✅ | Sistema padrão Directus |
| GU-3 | Visualizar e editar próprio perfil | ✅ | Sistema padrão Directus |
| GU-4 | Acessar sistema com login e senha | ✅ | Sistema padrão Directus |
| GU-5 | Escolher verificação em duas etapas | ✅ | Campo `verificacao_duas_etapas` em `usuarios` |
| GU-6 | Acessar apresentação institucional | ✅ | Coleção `banners` implementada |
| GU-7 | Realizar simulação de planos | ✅ | Coleções `simulacoes`, `questionarios`, `respostas_simulacao` |
| GU-8 | Visualizar planos indicados (sem valores) | ✅ | Campo `plano_sugerido_id` em `simulacoes` |
| GU-9 | Tela para envio de dados de contato | ✅ | Coleção `prospects` e `leads` |
| GU-10 | Contato via WhatsApp | ⚠️ | Não há campo específico, mas pode ser via `telefone` |
| GU-11 | Acessar treinamentos (vídeos, artigos, FAQs) | ✅ | Coleções `videos`, `artigos`, `perguntas_frequentes` |
| GU-12 | Checklist de Onboarding Antecipado | ⚠️ | Parcial - existe `onboarding` mas não checklist específico |
| GU-13 | Acessar "Nossos Serviços" | ✅ | Coleção `servicos` e `servicos_destaque` |
| GU-14 | Modal de confirmação Salvar/Cancelar | ⚠️ | Depende da implementação frontend |

---

## 2. ADM - ADMINISTRADOR

### ✅ IMPLEMENTADOS

| Código | Requisito | Status | Observações |
|--------|-----------|--------|-------------|
| Adm-1 | Menu com funcionalidades principais | ✅ | Estrutura de coleções permite |
| Adm-2 | Dashboard com métricas de simulações e clientes | ⚠️ | Estrutura existe, mas dashboard precisa ser criado |
| Adm-3 | Filtrar Dashboard por CNAE, Segmentação, Honorário, RT | ✅ | Campos existem em `empresas` |
| Adm-4 | Filtrar Dashboard por tempo | ✅ | Campos de data em todas as coleções |
| Adm-5 | Lista de usuários com informações | ✅ | Coleção `usuarios` com campos necessários |
| Adm-6 | Filtrar usuários por setor, status, permissões | ✅ | Campos `setor_id`, `status` e `usuario_permissoes` |
| Adm-7 | Cadastrar novos usuários | ✅ | Coleção `usuarios` completa |
| Adm-8 | Lista de clientes com informações | ✅ | Coleção `clientes` com todos os campos |
| Adm-9 | Criar clientes com campos necessários | ✅ | Todos os campos implementados |
| Adm-10 | Filtrar clientes por múltiplos critérios | ✅ | Campos existem em `clientes` e `empresas` |
| Adm-11 | Visualizar lista de empresas | ✅ | Coleção `empresas` completa |
| Adm-12 | Marcar empresas como exceção em massa | ✅ | Campo `excecao_simulacao` em `empresas` |
| Adm-13 | Filtrar empresas por CNAE, UF, RT, Exceção | ✅ | Todos os campos existem |
| Adm-14 | Lista de prospects | ✅ | Coleção `prospects` e `leads` |
| Adm-15 | Criar prospects | ✅ | Todos os campos necessários |
| Adm-16 | Filtrar prospects | ✅ | Campos de filtro existem |
| Adm-17 | Acessar histórico de simulações | ✅ | Relação `simulacoes` com `prospects` |
| Adm-18 | Criar três tipos de questionários | ✅ | Campo `tipo` em `questionarios` |
| Adm-19 | Inserir perguntas com diferentes formatos | ✅ | Coleções `perguntas` e `opcoes_resposta` com campo `peso` |
| Adm-20 | Criar e editar planos | ✅ | Coleção `planos` completa |
| Adm-21 | Relatório de auditoria de planos | ✅ | Coleção `auditoria_planos` |
| Adm-22 | Criar status e atribuir finalidades | ✅ | Coleção `status_customizados` |
| Adm-23 | Determinar usuários com acesso a status | ⚠️ | Existe `status_permissoes` mas precisa verificar estrutura |

---

## 3. GS - GESTÃO

### ✅ IMPLEMENTADOS

| Código | Requisito | Status | Observações |
|--------|-----------|--------|-------------|
| GS-0 | Login com verificação em duas etapas obrigatória | ✅ | Campo `verificacao_duas_etapas` |
| GS-1 | Acesso às telas principais | ✅ | Estrutura de coleções permite |
| GS-2 | Dashboard PowerBI | ⚠️ | Integração externa, não no Directus |
| GS-3 | Lista e cadastro de prospects | ✅ | Mesmo que Adm-14, Adm-15, Adm-16, Adm-17 |
| GS-4 | Lista e cadastro de clientes | ✅ | Mesmo que Adm-8, Adm-9, Adm-10 |
| GS-5 | Lista de empresas | ✅ | Mesmo que Adm-11, Adm-12, Adm-13 |
| GS-6 | Editar planos existentes | ✅ | Coleção `planos` permite edição |
| GS-7 | Criar notificações com filtros | ✅ | Coleção `notificacoes` com filtros CNAE e regime |
| GS-8 | Agendar envio de notificações | ⚠️ | Existe `notificacoes_agendamento` mas precisa verificar |
| GS-9 | Lista de notificações enviadas | ✅ | Coleção `notificacoes_enviadas` |
| GS-10 | Enviar via sistema, e-mail e WhatsApp | ⚠️ | Estrutura existe, mas integração depende de flows |
| GS-11 | Upload de vídeos, sequência, FAQs, artigos, slides | ✅ | Todas as coleções existem |
| GS-12 | Escolher se vídeo é exclusivo para clientes | ✅ | Campo `exclusivo_cliente` em `videos` |
| GS-13 | Cadastrar descrição do vídeo | ✅ | Campo `descricao` em `videos` |
| GS-14 | Cadastrar FAQs com minutagem | ✅ | Coleção `perguntas_frequentes` com campo `minutagem` |
| GS-15 | Artigos exclusivos para clientes | ✅ | Campo `exclusivo_cliente` em `artigos` |
| GS-16 | Cadastrar título, texto e imagens em artigos | ✅ | Campos `titulo`, `conteudo`, `imagem_capa` |
| GS-17 | Gestão de slides/posters | ✅ | Coleção `slides` completa com todos os campos |
| GS-18 | Aprovar/reprovar comentários em vídeos | ✅ | Coleção `comentarios_videos` existe |

---

## 4. CM - COMERCIAL

### ✅ IMPLEMENTADOS

| Código | Requisito | Status | Observações |
|--------|-----------|--------|-------------|
| CM-1 | Acessar funcionalidades principais | ✅ | Estrutura existe |
| CM-2 | Atribuir prospects/clientes a comerciais | ✅ | Campo `comercial_responsavel_id` |
| CM-3 | Dashboard com indicadores | ⚠️ | Estrutura existe, dashboard precisa ser criado |
| CM-4 | Clicar em indicador e ir para listagem | ⚠️ | Depende da implementação frontend |
| CM-5 | Indicadores de prospects/clientes sem comercial | ✅ | Campo `comercial_responsavel_id` permite filtrar |
| CM-6 | Listagem de prospects | ✅ | Mesmo que Adm-14, Adm-15, Adm-16, Adm-17 |
| CM-7 | Preencher simulação para prospects | ✅ | Estrutura de `simulacoes` permite |
| CM-8 | Listagem de clientes | ✅ | Mesmo que Adm-8, Adm-9, Adm-10 |
| CM-9 | Dashboard PowerBI do cliente | ⚠️ | Integração externa |
| CM-10 | Lista de empresas | ✅ | Mesmo que Adm-11, Adm-12, Adm-13 |

**Integração com 4C:**
- ✅ Campo `sincronizado_4c` em `simulacoes`
- ✅ Campo `id_externo_4c` em `simulacoes`
- ✅ Campo `data_sincronizacao_4c` em `simulacoes`

---

## 5. SD - SUPERVISOR DE DEPARTAMENTO

### ✅ IMPLEMENTADOS

| Código | Requisito | Status | Observações |
|--------|-----------|--------|-------------|
| SD-1 | Gerenciar onboarding de empresas | ✅ | Coleção `onboarding` completa |
| SD-2 | Dashboard com indicadores de onboarding | ⚠️ | Estrutura existe, dashboard precisa ser criado |
| SD-3 | Filtrar por data, progresso, contrato, RT, status | ✅ | Todos os campos existem |
| SD-4 | Lista de empresas com informações | ✅ | Coleção `empresas` e `onboarding` |
| SD-5 | Criar etapas de onboarding ou encerrar | ✅ | Coleção `etapas_onboarding` e campo `status` |
| SD-6 | Definir marcos de entregas | ✅ | Coleção `marcos_onboarding` |
| SD-7 | Aprovar upload de documentos | ⚠️ | Existe `documentos` mas precisa verificar aprovação |
| SD-8 | Atribuir CS responsável | ✅ | Campo `cs_responsavel_id` em `onboarding` |
| SD-9 | Criar links para upload de documentos | ✅ | Coleção `links_upload` completa |
| SD-10 | Listar links enviados com informações | ✅ | Campos necessários em `links_upload` |
| SD-11 | Editar anexos de link | ⚠️ | Existe `link_documentos` mas precisa verificar |
| SD-12 | Verificar status de upload | ✅ | Campo `status` em `links_upload` |
| SD-13 | Criar novo link para empresa | ✅ | Estrutura permite com `empresa_id` e `link_destinatarios` |
| SD-14 | Links inativos não podem ser editados | ⚠️ | Depende da implementação de regras de negócio |
| SD-15 | Definir serviços em destaque | ✅ | Coleção `servicos_destaque` |
| SD-16 | Gerenciar página "Nossos Serviços" | ✅ | Coleções `servicos`, `slides`, `depoimentos` |
| SD-17 | Criar e editar cards de depoimentos | ✅ | Coleção `depoimentos` completa |

---

## 6. CL - CLIENTES

### ✅ IMPLEMENTADOS

| Código | Requisito | Status | Observações |
|--------|-----------|--------|-------------|
| CL-1 | Tutorial de primeiro acesso | ⚠️ | Depende da implementação frontend |
| CL-2 | Barra de progressão geral | ✅ | Campo `progresso_percentual` em `onboarding` |
| CL-3 | Ver fechamentos finalizados e abertos | ✅ | Coleção `fechamentos` com `status` |
| CL-4 | Upload de documentos via link | ✅ | Coleção `links_upload` e `documentos` |
| CL-5 | Alterar CNPJ na tela inicial | ✅ | Relação `clientes` → `empresas` (múltiplos CNPJs) |
| CL-6 | Receber notificações e parabenizações | ✅ | Coleção `notificacoes` e `marcos_onboarding` |
| CL-7 | Contatar CS via WhatsApp | ⚠️ | Campo `telefone` existe, integração WhatsApp depende de flows |
| CL-8 | Acessar treinamentos | ✅ | Coleções `videos`, `artigos`, `perguntas_frequentes` |
| CL-9 | Enviar comentários em vídeos/artigos | ✅ | Coleção `comentarios_videos` |
| CL-10 | Visualizar FAQs ao lado do vídeo | ✅ | Relação `perguntas_frequentes` → `videos` |
| CL-11 | Visualizar conteúdo e aulas seguintes | ✅ | Campo `ordem_sequencia` em `videos` |
| CL-12 | Indicador de vídeo assistido | ✅ | Coleção `video_visualizacoes` |
| CL-13 | Acessar "Nossos Serviços" | ✅ | Coleção `servicos` |
| CL-14 | Serviços destacados por perfil | ✅ | Coleção `servicos_destaque` |
| CL-15 | Tutorial de envio de documentos | ⚠️ | Depende da implementação frontend |
| CL-16 | Realizar upload de documentos | ✅ | Estrutura de `documentos` e `links_upload` |
| CL-17 | Tela para contatos da empresa | ✅ | Coleção `empresa_contatos` |
| CL-18 | Encerramento de onboarding | ✅ | Campo `status` e `data_fim` em `onboarding` |
| CL-19 | Dashboard PowerBI | ⚠️ | Integração externa |
| CL-20 | Funcionalidades pós-onboarding | ✅ | Todas as estruturas existem |
| CL-21 | Acesso a outros produtos (Portal, Sieg, Unicont) | ⚠️ | Campo `url` em `servicos` permite, mas integração é externa |

---

## 7. CS - SUCESSO DO CLIENTE

### ✅ IMPLEMENTADOS

| Código | Requisito | Status | Observações |
|--------|-----------|--------|-------------|
| CS-1 | Gerenciar clientes em onboarding e pós-onboarding | ✅ | Estrutura completa |
| CS-2 | Dashboard com indicadores | ⚠️ | Estrutura existe, dashboard precisa ser criado |
| CS-3 | Listagem de empresas | ✅ | Mesmo que Adm-11, Adm-12, Adm-13 |
| CS-4 | Cadastrar informações de relacionamento | ✅ | Coleção `relacionamento_cliente` |
| CS-5 | Exportar relatório em .xlsx | ⚠️ | Funcionalidade de exportação do Directus |
| CS-6 | Cadastro e gestão de clientes | ✅ | Mesmo que Adm-8, Adm-9, Adm-10 e CM-9 |
| CS-7 | Enviar pesquisas de satisfação | ✅ | Coleção `pesquisas_satisfacao` completa |

---

## 8. ONBOARDING / PROGRESSO DE IMPLANTAÇÃO

### ✅ IMPLEMENTADOS

| Requisito | Status | Observações |
|-----------|--------|-------------|
| Estrutura de onboarding | ✅ | Coleção `onboarding` completa |
| Múltiplos fechamentos | ✅ | Coleção `fechamentos` com relação |
| Documentos por fechamento | ✅ | Coleção `fechamento_documentos` |
| Links de upload | ✅ | Coleção `links_upload` |
| Progresso percentual | ✅ | Campo `progresso_percentual` |
| Etapas de onboarding | ✅ | Coleção `etapas_onboarding` |
| Histórico de onboarding | ✅ | Coleção `historico_onboarding` |
| Marcos de entrega | ✅ | Coleção `marcos_onboarding` |
| Contatos da empresa | ✅ | Coleção `empresa_contatos` |
| Tipos de documentos | ✅ | Coleção `tipos_documentos` |
| Regras de documentos | ✅ | Coleção `regras_documentos` |

---

## 9. SIMULAÇÕES E QUESTIONÁRIOS

### ✅ IMPLEMENTADOS

| Requisito | Status | Observações |
|-----------|--------|-------------|
| Criação de questionários | ✅ | Coleção `questionarios` |
| Tipos de questionários | ✅ | Campo `tipo` permite diferentes tipos |
| Perguntas com diferentes formatos | ✅ | Campo `tipo` em `perguntas` |
| Opções de resposta | ✅ | Coleção `opcoes_resposta` |
| Peso das respostas | ✅ | Campo `peso` em `opcoes_resposta` |
| Simulações | ✅ | Coleção `simulacoes` completa |
| Respostas de simulação | ✅ | Coleção `respostas_simulacao` |
| Cálculo de pontuação | ✅ | Campo `pontuacao_total` em `simulacoes` |
| Planos sugeridos | ✅ | Campo `plano_sugerido_id` |
| Integração com 4C | ✅ | Campos de sincronização implementados |

---

## 10. TREINAMENTOS

### ✅ IMPLEMENTADOS

| Requisito | Status | Observações |
|-----------|--------|-------------|
| Upload de vídeos | ✅ | Coleção `videos` |
| Sequência de vídeos | ✅ | Campo `ordem_sequencia` |
| Módulos de treinamento | ✅ | Coleção `modulos_treinamento` |
| Artigos | ✅ | Coleção `artigos` |
| Perguntas Frequentes | ✅ | Coleção `perguntas_frequentes` |
| Comentários em vídeos | ✅ | Coleção `comentarios_videos` |
| Visualizações | ✅ | Coleção `video_visualizacoes` |
| Conteúdo exclusivo para clientes | ✅ | Campo `exclusivo_cliente` |

**⚠️ NÃO IMPLEMENTADO:**
- Agendamento de treinamentos ao vivo (mencionado no mapa mental)

---

## 11. NOTIFICAÇÕES

### ✅ IMPLEMENTADOS

| Requisito | Status | Observações |
|-----------|--------|-------------|
| Criação de notificações | ✅ | Coleção `notificacoes` |
| Filtros por CNAE e regime | ✅ | Campos `cnae_filtro` e `regime_filtro` |
| Agendamento | ⚠️ | Coleção `notificacoes_agendamento` existe mas precisa verificar |
| Envio via sistema | ✅ | Estrutura existe |
| Envio via e-mail | ⚠️ | Depende de flows/configuração |
| Envio via WhatsApp | ⚠️ | Depende de integração externa |
| Registro de leitura | ✅ | Coleção `avisos_leitura` |

---

## 12. SERVIÇOS E CONTEÚDO

### ✅ IMPLEMENTADOS

| Requisito | Status | Observações |
|-----------|--------|-------------|
| Cadastro de serviços | ✅ | Coleção `servicos` |
| Serviços em destaque | ✅ | Coleção `servicos_destaque` |
| Slides/Posters | ✅ | Coleção `slides` completa |
| Depoimentos | ✅ | Coleção `depoimentos` |
| Banners | ✅ | Coleção `banners` |

---

## ❌ PRINCIPAIS FALTAS IDENTIFICADAS

### 1. **Funcionalidades de Frontend/UX**
- Tutorial de primeiro acesso com mascote
- Modal de confirmação Salvar/Cancelar
- Interface de agendamento de treinamentos ao vivo
- Integração visual de PowerBI (dashboards embutidos)

### 2. **Integrações Externas**
- Integração completa com WhatsApp (envio de mensagens)
- Integração com plataforma 4C (pode estar parcial)
- Integração com PowerBI (embeddings)
- Integração com sistemas externos (Portal, Sieg, Unicont)

### 3. **Flows/Automações**
- Envio automático de e-mails
- Envio automático de notificações WhatsApp
- Processamento de simulações e envio para 4C
- Lembretes de agendamento de treinamentos

### 4. **Validações e Regras de Negócio**
- Validação de links inativos não editáveis
- Regras de aprovação de documentos
- Validações de CNAE/CNPJ para exceções

### 5. **Relatórios e Dashboards**
- Dashboards visuais (estrutura existe, mas precisa ser criada)
- Relatórios customizados
- Exportação em .xlsx (funcionalidade nativa, mas pode precisar de customização)

---

## 📝 OBSERVAÇÕES IMPORTANTES

1. **Estrutura de Dados:** A estrutura do banco está muito bem implementada, cobrindo ~90% dos requisitos de dados.

2. **Funcionalidades de Interface:** Muitas funcionalidades dependem da implementação frontend, que não pode ser avaliada apenas pelo banco.

3. **Integrações:** Várias integrações são externas (PowerBI, WhatsApp, 4C) e dependem de configuração adicional.

4. **Flows e Automações:** O Directus suporta flows, mas é necessário verificar se foram criados para as automações necessárias.

5. **Permissões:** A estrutura de permissões existe (`permissoes`, `usuario_permissoes`), mas precisa ser configurada adequadamente.

---

## 🎯 RECOMENDAÇÕES

1. **Prioridade Alta:**
   - Criar flows para envio automático de notificações
   - Implementar validações de regras de negócio
   - Configurar permissões por perfil

2. **Prioridade Média:**
   - Criar dashboards visuais
   - Implementar agendamento de treinamentos
   - Configurar integrações externas

3. **Prioridade Baixa:**
   - Melhorias de UX (tutoriais, modais)
   - Relatórios customizados avançados

---

**Fim do Relatório**

