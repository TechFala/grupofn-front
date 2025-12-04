# Documentação Técnica - Banco de Dados Plataforma FN
**Versão:** 1.0  
**Data:** 03/12/2025  
**Autores:** Equipe Técnica  

---

## Índice

1. [Visão Geral da Arquitetura](#1-visão-geral-da-arquitetura)
2. [Estrutura de Collections](#2-estrutura-de-collections)
3. [Módulos Funcionais](#3-módulos-funcionais)
4. [Regras de Negócio](#4-regras-de-negócio)
5. [Integrações Externas](#5-integrações-externas)
6. [Políticas de Segurança](#6-políticas-de-segurança)
7. [Índices e Performance](#7-índices-e-performance)
8. [Backups e Disaster Recovery](#8-backups-e-disaster-recovery)

---

## 1. Visão Geral da Arquitetura

### 1.1 Tecnologia Base
- **Backend CMS:** Directus 10.x
- **Banco de Dados:** PostgreSQL 14+
- **ORM:** Interno do Directus
- **API:** REST + GraphQL (geradas automaticamente pelo Directus)

### 1.2 Princípios de Design
1. **Normalização**: 3ª Forma Normal (3NF) para evitar redundância
2. **Auditoria**: Todas as collections têm `data_criacao` e `data_atualizacao`
3. **Soft Delete**: Status "inativo" ao invés de exclusão física
4. **Configurabilidade**: Uso de tabelas de configuração ao invés de hardcode
5. **Rastreabilidade**: Foreign Keys para usuários (`directus_users`) em ações críticas

### 1.3 Estatísticas da Base
- **Total de Collections Customizadas:** 35
- **Total de Relacionamentos (FKs):** 48
- **Collections com Auditoria Explícita:** 3 (`auditoria_planos`, `historico_onboarding`, `interacoes_leads`)
- **Integrações Externas:** 5 (4C, Domínio, PowerBI, WhatsApp, Sistemas Legados)

---

## 2. Estrutura de Collections

### 2.1 Módulo Comercial e Leads

#### `leads`
**Descrição:** Gestão de prospects que ainda não são clientes.

**Campos Principais:**
- `nome`, `email`, `telefone`, `cpf` - Identificação
- `logradouro`, `cidade`, `uf`, `cep` - Endereço completo
- `status` - Enum: `novo`, `em_analise`, `convertido`, `perdido`
- `origem` - Enum: `site`, `indicacao`, `redes_sociais`, `outros`
- `responsavel_comercial` (FK → `directus_users`) - Comercial atribuído

**Relacionamentos:**
- 1:N com `interacoes_leads` - Histórico de contatos
- 1:N com `simulacoes` - Simulações realizadas

**Regras de Negócio:**
- Um lead só pode ser convertido para cliente uma vez
- Leads com status "perdido" por mais de 6 meses podem ser reativados
- Campos obrigatórios: `nome`, `email`, `telefone`

---

#### `interacoes_leads`
**Descrição:** Histórico de contatos com leads (CRM básico).

**Campos Principais:**
- `lead_id` (FK → `leads`)
- `tipo` - Enum: `ligacao`, `whatsapp`, `email`, `reuniao`
- `resumo` - Texto livre
- `data_interacao` - Timestamp
- `responsavel_id` (FK → `directus_users`)

**Regras de Negócio:**
- Toda interação deve ter um responsável registrado
- Interações não podem ser deletadas, apenas desativadas
- Comerciais veem apenas interações que criaram ou de seus leads atribuídos

---

#### `simulacoes`
**Descrição:** Registro de simulações de planos realizadas por prospects ou clientes.

**Campos Principais:**
- `questionario_id` (FK → `questionarios`)
- `lead_id` (FK → `leads`) - Novo campo, vincula ao lead
- `plano_sugerido_id` (FK → `planos`)
- `resultado_json` - JSON com respostas do questionário
- `valor_estimado` - Decimal, valor calculado
- `sincronizado_4c` - Boolean, flag de sincronização
- `data_sincronizacao_4c` - Timestamp
- `id_externo_4c` - String, ID no sistema 4C

**Regras de Negócio:**
- Simulações de clientes com "exceção" não exibem valores
- Após 7 dias sem resposta do comercial, lead recebe follow-up automático
- Integração com 4C é assíncrona (fila de jobs)

---

### 2.2 Módulo Cliente e Empresas

#### `clientes`
**Descrição:** Pessoas físicas ou jurídicas que contrataram serviços.

**Campos Principais:**
- `usuario_id` (FK → `usuarios`) - Login do cliente na plataforma
- `razao_social`, `cnpj`
- `regime_tributario` - Enum: `simples`, `presumido`, `real`, `mei`
- `segmento` - String livre
- `responsavel_comercial_id` (FK → `directus_users`)
- `responsavel_cs_id` (FK → `directus_users`)
- `responsavel_operacional_id` (FK → `directus_users`)
- `tipo_contrato` - Enum: `digital`, `premium`, `standard`
- `status` - Ativo/Inativo

**Relacionamentos:**
- 1:N com `empresas` - Um cliente pode ter múltiplos CNPJs
- 1:N com `respostas_pesquisas` - Pesquisas de satisfação respondidas

**Regras de Negócio:**
- Multi-CNPJ: Um cliente pode ter N empresas
- Cliente só é inativado se todas as empresas estiverem inativas
- CS responsável é notificado de qualquer mudança de status

---

#### `empresas`
**Descrição:** CNPJs específicos de um cliente (multi-empresa).

**Campos Principais:**
- `cliente_id` (FK → `clientes`)
- `cnae_principal_id` (FK → `cnaes`)
- `razao_social`, `cnpj`, `inscricao_estadual`
- `regime_tributario`, `porte`
- `grupo_economico` - String, para grandes contas
- `motivo_saida` - Texto livre (campo de churn)

**Relacionamentos:**
- 1:N com `socios` - Quadro societário
- 1:1 com `onboarding` - Processo de onboarding

**Regras de Negócio:**
- CNPJ único no banco (constraint DB)
- Dados importados do sistema Domínio diariamente via ETL
- Empresas do mesmo grupo econômico podem compartilhar documentos

---

#### `socios`
**Descrição:** Quadro societário das empresas.

**Campos Principais:**
- `empresa_id` (FK → `empresas`)
- `nome`, `cpf`, `email`, `telefone`
- `percentual_participacao` - Decimal

**Regras de Negócio:**
- Soma dos percentuais de uma empresa deve ser ≤ 100%
- Sócios podem receber links de upload de documentos

---

#### `cnaes`
**Descrição:** Tabela de classificação de atividades econômicas.

**Campos Principais:**
- `codigo` - String (ex: "6201-5/00")
- `descricao` - String

**Regras de Negócio:**
- Importada de fonte oficial (IBGE)
- CNAEs de "exceção" não recebem proposta automática

---

### 2.3 Módulo Onboarding

#### `onboarding`
**Descrição:** Controle do processo de onboarding de novas empresas.

**Campos Principais:**
- `empresa_id` (FK → `empresas`)
- `etapa_atual` - String livre ou FK para `status_customizados`
- `datas` - JSON com datas de marcos (primeiro_fechamento, etc.)
- `criado_por` (FK → `directus_users`)

**Relacionamentos:**
- 1:N com `onboarding_docs` - Documentos solicitados/enviados
- 1:N com `upload_tokens` - Links gerados
- 1:N com `historico_onboarding` - Auditoria de mudanças

**Regras de Negócio:**
- Cada empresa tem apenas 1 onboarding ativo por vez
- Progresso calculado por: `(docs_aprovados / docs_totais) * 100`
- Notificações automáticas baseadas em `marcos_onboarding`

---

#### `onboarding_docs`
**Descrição:** Documentos específicos de cada onboarding.

**Campos Principais:**
- `onboarding_id` (FK → `onboarding`)
- `tipo_documento_id` (FK → `tipos_documentos`)
- `nome` - String, nome do arquivo
- `status` - Enum: `pendente`, `enviado`, `aprovado`, `reprovado`
- `justificativa` - Texto livre (usado em reprovação)
- `arquivo` (FK → `directus_files`)

**Regras de Negócio:**
- Documentos obrigatórios definidos por `regras_documentos` baseado em regime tributário
- Supervisor pode aprovar/reprovar documentos
- Reprovação exige justificativa obrigatória
- Cliente é notificado a cada mudança de status

---

#### `upload_tokens`
**Descrição:** Links públicos para upload de documentos.

**Campos Principais:**
- `onboarding_id` (FK → `onboarding`)
- `token` - String UUID
- `data_validade` - Timestamp
- `status` - Enum: `ativo`, `expirado`
- `documentos_solicitados` - JSON array

**Regras de Negócio:**
- Tokens expiram em 30 dias por padrão
- Link enviado por email para cliente e sócios
- Após expiração, novo link deve ser gerado

---

#### `historico_onboarding`
**Descrição:** Auditoria de todas as ações no onboarding.

**Campos Principais:**
- `onboarding_id` (FK → `onboarding`)
- `acao` - String (ex: "Documento Aprovado", "Etapa Avançada")
- `descricao` - Texto livre
- `usuario_id` (FK → `directus_users`)
- `data_acao` - Timestamp

**Regras de Negócio:**
- Registros de auditoria são imutáveis (insert-only)
- Cliente pode visualizar seu próprio histórico
- Supervisor e CS veem histórico completo

---

#### `marcos_onboarding`
**Descrição:** Configuração de notificações automáticas por progresso.

**Campos Principais:**
- `nome` - String (ex: "50% Concluído")
- `percentual_gatilho` - Integer (0-100)
- `mensagem_notificacao` - Texto da mensagem
- `enviar_email`, `enviar_whatsapp` - Booleans

**Regras de Negócio:**
- Disparado automaticamente quando onboarding atinge %
- Pode ter múltiplos marcos (25%, 50%, 75%, 100%)
- Sistema verifica a cada atualização de documento

---

#### `status_customizados`
**Descrição:** Status configuráveis pelo Admin com controle de finalidade.

**Campos Principais:**
- `nome` - String
- `finalidade` - Enum: `prospects`, `clientes`, `onboarding`, `geral`
- `cor` - String (hex color)
- `ativo` - Boolean

**Regras de Negócio:**
- Admin pode restringir uso de status por perfil
- Status "geral" aparece em todos os contextos
- Cores ajudam na visualização de dashboards

---

### 2.4 Módulo Planos e Questionários

#### `planos`
**Descrição:** Planos de serviço oferecidos pelo Grupo FN.

**Campos Principais:**
- `nome` - String
- `preco` - Decimal
- `funcionalidades` - Text (separadas por vírgula ou JSON)
- `pontuacao_minima` - Integer, para matching com simulação
- `status` - Ativo/Inativo

**Relacionamentos:**
- 1:N com `auditoria_planos` - Histórico de alterações

**Regras de Negócio:**
- Pontuação calculada pelas respostas do questionário
- Planos inativos não aparecem em simulações
- Alterações de preço são auditadas

---

#### `questionarios`
**Descrição:** Questionários para simulação ou pesquisa de satisfação.

**Campos Principais:**
- `nome` - String
- `tipo` - Enum: `simulacao`, `satisfacao`
- `descricao` - Text
- `status` - Ativo/Inativo

**Relacionamentos:**
- 1:N com `perguntas` - Perguntas do questionário
- 1:N com `simulacoes` - Simulações realizadas
- 1:N com `respostas_pesquisas` - Pesquisas respondidas

**Regras de Negócio:**
- Questionários de simulação têm 3 tipos: Prospects, Clientes, Satisfação
- Perguntas têm peso para cálculo de plano
- Apenas 1 questionário ativo por tipo

---

#### `perguntas`
**Descrição:** Perguntas de questionários.

**Campos Principais:**
- `questionario_id` (FK → `questionarios`)
- `texto` - String
- `tipo` - Enum: `texto_longo`, `escolha_unica`, `multipla_escolha`
- `opcoes` - JSON (para escolhas)
- `obrigatoria` - Boolean

**Regras de Negócio:**
- Cada resposta tem peso para cálculo de pontuação
- Perguntas podem ser reordenadas (campo `ordem`)
- Perguntas obrigatórias bloqueiam envio

---

#### `respostas_pesquisas`
**Descrição:** Respostas de pesquisas de satisfação.

**Campos Principais:**
- `cliente_id` (FK → `clientes`)
- `questionario_id` (FK → `questionarios`)
- `respostas_json` - JSON
- `nps_score` - Integer (0-10)

**Regras de Negócio:**
- NPS calculado para gerar dashboard CS
- Clientes podem responder múltiplas vezes
- Respostas são anônimas internamente (apenas CS e Gestão veem)

---

### 2.5 Módulo Treinamentos

#### `videos`
**Descrição:** Vídeos de treinamento para clientes e prospects.

**Campos Principais:**
- `modulo_id` (FK → `modulos_treinamento`)
- `titulo`, `descricao`, `url`
- `duracao_segundos` - Integer
- `ordem` - Integer, para sequência de aulas
- `exclusivo_cliente` - Boolean
- `criado_por` (FK → `directus_users`)

**Relacionamentos:**
- 1:N com `video_visualizacoes` - Tracking de views
- 1:N com `comentarios_videos` - Dúvidas/comentários
- 1:N com `faqs` - FAQs relacionadas

**Regras de Negócio:**
- Prospects só veem vídeos públicos
- Sistema marca vídeos como "assistido" se >80% foi visto
- Comentários passam por moderação antes de aparecer

---

#### `modulos_treinamento`
**Descrição:** Agrupamento de vídeos em módulos/trilhas.

**Campos Principais:**
- `nome` - String
- `ordem` - Integer

**Regras de Negócio:**
- Módulos têm sequência recomendada
- Cliente vê sugestão de "próxima aula"

---

#### `video_visualizacoes`
**Descrição:** Tracking de visualizações de vídeos.

**Campos Principais:**
- `video_id` (FK → `videos`)
- `usuario_id` (FK → `usuarios`)
- `data_visualizacao` - Timestamp
- `assistido_completo` - Boolean

**Regras de Negócio:**
- Registrado quando vídeo inicia reprodução
- `assistido_completo` = true se ≥80% foi visto

---

#### `comentarios_videos`
**Descrição:** Comentários e dúvidas em vídeos.

**Campos Principais:**
- `video_id` (FK → `videos`)
- `usuario_id` (FK → `directus_users`)
- `comentario` - Text
- `status` - Enum: `pendente`, `aprovado`, `rejeitado`

**Regras de Negócio:**
- Gestão aprova/rejeita comentários
- Comentários aparecem na ordem cronológica
- CS pode responder comentários

---

#### `artigos`
**Descrição:** Artigos de blog/conhecimento.

**Campos Principais:**
- `titulo`, `conteudo` (markdown)
- `imagem_capa` - String (URL ou FK files)
- `categoria` - Enum: `treinamento`, `institucional`, `onboarding`
- `exclusivo_cliente` - Boolean
- `visualizacoes` - Integer

**Regras de Negócio:**
- Suporta Markdown para formatação rica
- Pode ter múltiplas imagens no corpo
- Categorias filtram exibição

---

#### `faqs`
**Descrição:** Perguntas frequentes vinculadas a vídeos.

**Campos Principais:**
- `video_id` (FK → `videos`) - Opcional
- `pergunta`, `resposta` (markdown)
- `minutagem` - String (ex: "03:45"), tempo do vídeo
- `ativo` - Boolean

**Regras de Negócio:**
- FAQs aparecem ao lado do vídeo relacionado
- Minutagem permite link direto para parte do vídeo
- Podem existir FAQs gerais (sem vídeo vinculado)

---

### 2.6 Módulo Comunicação e Marketing

#### `banners`
**Descrição:** Carrossel de slides na home.

**Campos Principais:**
- `imagem` (FK → `directus_files`)
- `titulo`, `link`
- `ativo` - Boolean
- `ordem` - Integer
- `dispositivo` - Enum: `desktop`, `mobile`, `ambos`

**Regras de Negócio:**
- Apenas banners ativos aparecem
- Ordem define sequência no carrossel
- Imagens responsivas por dispositivo

---

#### `avisos_clientes`
**Descrição:** Notificações em massa ou segmentadas.

**Campos Principais:**
- `titulo`, `mensagem`
- `data_envio` - Timestamp (pode ser futuro = agendado)
- `status` - Enum: `agendado`, `enviado`
- `destinatarios_filtro` - JSON (ex: `{"cnae": "6201-5/00"}`)

**Relacionamentos:**
- 1:N com `avisos_leitura` - Tracking de leitura

**Regras de Negócio:**
- Pode filtrar por: CNAE, Regime, UF, Tipo de Contrato
- Suporta agendamento futuro
- Envia via: Sistema (notificação interna), Email, WhatsApp
- Pode agendar múltiplas mensagens (ex: 15 dias antes, 7 dias, dia)

---

#### `avisos_leitura`
**Descrição:** Registro de leitura de avisos.

**Campos Principais:**
- `aviso_id` (FK → `avisos_clientes`)
- `usuario_id` (FK → `directus_users`)
- `data_leitura` - Timestamp

**Regras de Negócio:**
- Registrado quando cliente abre o aviso
- CS vê % de leitura dos avisos

---

#### `depoimentos`
**Descrição:** Depoimentos de clientes para credibilidade.

**Campos Principais:**
- `nome_cliente`, `empresa`
- `texto` - Text
- `foto` (FK → `directus_files`)
- `ativo` - Boolean

**Regras de Negócio:**
- Exibidos na página "Nossos Serviços"
- Rotacionados aleatoriamente

---

### 2.7 Módulo Documentos e Regras

#### `tipos_documentos`
**Descrição:** Catálogo de tipos de documentos.

**Campos Principais:**
- `nome` - String (ex: "Contrato Social")
- `descricao` - Text

**Relacionamentos:**
- 1:N com `onboarding_docs`
- 1:N com `regras_documentos`

**Regras de Negócio:**
- Base de dados normalizada para tipos
- Evita texto livre em uploads

---

#### `regras_documentos`
**Descrição:** Define quais documentos são obrigatórios por regime.

**Campos Principais:**
- `tipo_documento_id` (FK → `tipos_documentos`)
- `regime_tributario` - Enum: `simples`, `presumido`, `real`, `mei`
- `obrigatorio` - Boolean

**Regras de Negócio:**
- Regimes diferentes têm documentos diferentes
- Sistema calcula automaticamente % de progresso com base nisso

---

### 2.8 Módulo Auditoria

#### `auditoria_planos`
**Descrição:** Histórico de alterações em planos.

**Campos Principais:**
- `plano_id` (FK → `planos`)
- `usuario_id` (FK → `usuarios`)
- `campo_alterado`, `valor_anterior`, `valor_novo`
- `data_alteracao` - Timestamp

**Regras de Negócio:**
- Registrado automaticamente via trigger ou hook do Directus
- Imutável (insert-only)
- Admin pode gerar relatório por período

---

### 2.9 Configurações Globais

#### `configuracoes_globais`
**Descrição:** Configurações gerais do sistema (singleton).

**Campos Principais:**
- `link_portal_cliente`, `link_sieg`, `link_unicont`
- `texto_boas_vindas` - Text
- `whatsapp_suporte` - String (número formatado)

**Regras de Negócio:**
- Apenas 1 registro na tabela (singleton)
- Alterações refletem imediatamente no front
- Links externos validados no front

---

## 3. Módulos Funcionais

### 3.1 Fluxo de Conversão de Lead

1. **Captação**: Lead cadastrado via formulário do site ou manual
2. **Simulação**: Lead preenche questionário → sistema sugere planos
3. **Qualificação**: Comercial analisa e entra em contato (registrado em `interacoes_leads`)
4. **Conversão**: Lead vira `cliente`, empresa criada, onboarding iniciado
5. **Follow-up**: Se não responder em 7 dias, disparo automático

### 3.2 Fluxo de Onboarding

1. **Início**: Supervisor cria processo de onboarding para empresa
2. **Definição**: Sistema define docs obrigatórios baseado em `regras_documentos`
3. **Notificação**: Cliente recebe boas-vindas e primeiro link de upload
4. **Coleta**: Cliente faz upload via token público
5. **Validação**: Supervisor aprova/reprova documentos
6. **Marcos**: Sistema dispara parabenizações em 50%, 75%, 100%
7. **Encerramento**: Supervisor finaliza onboarding manualmente

### 3.3 Fluxo de Treinamento

1. **Acesso**: Cliente loga e vê módulos disponíveis
2. **Progressão**: Sistema sugere próximo vídeo da trilha
3. **Engajamento**: Cliente assiste, comenta, consulta FAQs
4. **Tracking**: Sistema registra progresso (assistido_completo)
5. **Certificação**: (Futura) Após completar módulo

### 3.4 Fluxo de Notificações

1. **Criação**: Gestão cria aviso com filtros
2. **Agendamento**: Define data/hora de envio
3. **Segmentação**: Sistema filtra destinatários (JSON filter)
4. **Disparo**: Cron job envia via email + WhatsApp + sistema
5. **Tracking**: Registra leituras em `avisos_leitura`

---

## 4. Regras de Negócio Globais

### 4.1 Hierarquia de Usuários

```
Admin > Gestão > Supervisor > CS/Comercial > Cliente
```

- **Admin**: Acesso total, cria usuários, altera tudo
- **Gestão**: Dashboards, treinamentos, notificações, planos
- **Supervisor**: Onboarding, links, atribuição de CS
- **Comercial**: Leads, simulações, clientes (carteira própria)
- **CS**: Clientes atribuídos, pesquisas, suporte
- **Cliente**: Onboarding próprio, treinamentos, dashboard

### 4.2 Multi-CNPJ e Multi-Usuário

- 1 Cliente pode ter N Empresas (multi-CNPJ)
- 1 Empresa pode ter N Sócios
- 1 Cliente pode ter N Usuários de acesso (ex: contador + sócio)
- Cada empresa tem seu próprio onboarding independente

### 4.3 Status de Sistema

**Leads:**
- `novo` → `em_analise` → `convertido` | `perdido`

**Onboarding:**
- Calculado por % de documentos aprovados
- Status customizados em `status_customizados`

**Documentos:**
- `pendente` → `enviado` → `aprovado` | `reprovado` → `enviado` (loop)

**Avisos:**
- `agendado` → `enviado` (não há cancelamento após envio)

### 4.4 Sincronização 4C

- Toda simulação deve ser enviada ao 4C
- Tentativas de sincronização: 3x com backoff exponencial
- Falhas registradas em logs (fora do banco)
- Campo `sincronizado_4c` = false até confirmação

---

## 5. Integrações Externas

### 5.1 Sistema 4C (CRM Comercial)

**Direção:** Plataforma → 4C  
**Método:** API REST  
**Trigger:** Ao finalizar simulação  
**Dados Enviados:**
- Nome, email, telefone do lead
- Respostas do questionário
- Plano sugerido
- Valor estimado

**Campos de Controle:**
- `simulacoes.sincronizado_4c`
- `simulacoes.data_sincronizacao_4c`
- `simulacoes.id_externo_4c`

---

### 5.2 Sistema Domínio (ERP Contábil)

**Direção:** Domínio → Plataforma  
**Método:** ETL diário (cronjob)  
**Dados Importados:**
- Empresas (CNPJ, Razão Social, Regime)
- Dados fiscais para PowerBI

**Tabelas Afetadas:**
- `empresas` (atualização de dados)

---

### 5.3 Power BI (Dashboards)

**Direção:** Plataforma → PowerBI  
**Método:** Direct Query ou Importação agendada  
**Conexão:** PostgreSQL nativo  

**Dashboards Criados:**
1. **Gestão**: Simulações, clientes por contrato
2. **Comercial**: Leads por status, conversão, carteira
3. **CS**: NPS, churn, satisfação
4. **Cliente**: Dados fiscais (vindo do Domínio)

---

### 5.4 WhatsApp Business API

**Direção:** Plataforma → WhatsApp  
**Método:** API (provedor a definir: Twilio, Zenvia, etc.)  
**Trigger:** 
- Avisos com flag `enviar_whatsapp = true`
- Mudanças de status de onboarding (opcional)

---

### 5.5 Sistemas Legados (Portal/Sieg/Unicont)

**Direção:** Plataforma → Sistemas  
**Método:** Deep Links  
**Dados:** Links configurados em `configuracoes_globais`

---

## 6. Políticas de Segurança

### 6.1 Autenticação e Autorização

**Autenticação:**
- Directus nativo (JWT tokens)
- 2FA obrigatório para: Admin, Gestão, Supervisor
- 2FA opcional para: Comercial, CS, Cliente

**Permissões por Collection:**
| Collection | Admin | Gestão | Supervisor | Comercial | CS | Cliente |
|------------|-------|--------|------------|-----------|----|---------| 
| `leads` | CRUD | R | R | CRUD (próprios) | R | - |
| `clientes` | CRUD | CRUD | R | R (próprios) | R (atribuídos) | R (próprio) |
| `onboarding` | CRUD | R | CRUD | R | R (atribuídos) | R (próprio) |
| `planos` | CRUD | CRU | R | R | R | R |
| `videos` | CRUD | CRUD | R | R | R | R (não-exclusivos ou cliente) |
| `avisos_clientes` | CRUD | CRUD | R | R | R | R (próprios) |

**Legenda:** C=Create, R=Read, U=Update, D=Delete

### 6.2 LGPD e Privacidade

- **Dados Sensíveis:** CPF, CNPJ, emails são criptografados em repouso (PostgreSQL TDE)
- **Direito ao Esquecimento:** Endpoint customizado para anonimização de dados
- **Consentimento:** Campo `aceite_lgpd` em `usuarios` (collection nativa Directus)
- **Auditoria:** Logs de acesso mantidos por 1 ano

### 6.3 Rate Limiting

- API pública (simulações): 10 req/min por IP
- API autenticada: 100 req/min por usuário
- Upload de arquivos: 50MB max por arquivo, 5 arquivos simultâneos

---

## 7. Índices e Performance

### 7.1 Índices Recomendados

```sql
-- Leads
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_responsavel ON leads(responsavel_comercial);

-- Onboarding
CREATE INDEX idx_onboarding_empresa ON onboarding(empresa_id);
CREATE INDEX idx_onboarding_docs_status ON onboarding_docs(status);

-- Simulacoes
CREATE INDEX idx_simulacoes_lead ON simulacoes(lead_id);
CREATE INDEX idx_simulacoes_4c ON simulacoes(sincronizado_4c) WHERE sincronizado_4c = false;

-- Videos
CREATE INDEX idx_video_visualizacoes_usuario ON video_visualizacoes(usuario_id);
CREATE INDEX idx_comentarios_status ON comentarios_videos(status);

-- Avisos
CREATE INDEX idx_avisos_data_envio ON avisos_clientes(data_envio);
```

### 7.2 Queries Otimizadas

**Dashboard Comercial - Leads por Status:**
```sql
SELECT status, COUNT(*) 
FROM leads 
WHERE responsavel_comercial = :user_id 
GROUP BY status;
```

**Progresso de Onboarding:**
```sql
SELECT 
  o.id,
  e.razao_social,
  COUNT(od.id) FILTER (WHERE od.status = 'aprovado') AS docs_aprovados,
  COUNT(od.id) AS docs_totais,
  (COUNT(od.id) FILTER (WHERE od.status = 'aprovado')::float / COUNT(od.id) * 100) AS progresso
FROM onboarding o
JOIN empresas e ON o.empresa_id = e.id
LEFT JOIN onboarding_docs od ON o.id = od.onboarding_id
GROUP BY o.id, e.razao_social;
```

### 7.3 Caching

- **PowerBI:** Refresh incremental a cada 6h
- **Configurações Globais:** Cache em memória (Redis) com TTL 1h
- **Vídeos Públicos:** CDN com cache de 7 dias

---

## 8. Backups e Disaster Recovery

### 8.1 Estratégia de Backup

**Banco de Dados (PostgreSQL):**
- **Full Backup:** Diário às 02:00 UTC
- **Incremental:** A cada 6 horas
- **Retenção:** 
  - Últimos 7 dias: backup diário
  - Últimos 4 semanas: backup semanal (domingo)
  - Últimos 12 meses: backup mensal (dia 1)

**Arquivos (directus_files):**
- Armazenados em S3 com versionamento
- Replicação cross-region

### 8.2 RPO e RTO

- **RPO (Recovery Point Objective):** 6 horas
- **RTO (Recovery Time Objective):** 2 horas

### 8.3 Plano de Disaster Recovery

1. **Detecção:** Monitoramento 24/7 (Datadog/New Relic)
2. **Notificação:** Alerta para equipe de infra
3. **Failover:** Banco secundário em standby (replicação assíncrona)
4. **Restauração:** Restore do último backup + replay de logs
5. **Validação:** Checklist de integridade (smoke tests)

---

## 9. Manutenção e Evolução

### 9.1 Migrations

- **Ferramenta:** Directus CLI ou SQL direto
- **Versionamento:** Semantic Versioning (SemVer)
- **Teste:** Sempre em ambiente staging antes de produção
- **Rollback:** Plano de rollback para cada migration

### 9.2 Limpeza de Dados

**Jobs Agendados:**
- **Tokens Expirados:** Deletar `upload_tokens` com `data_validade < NOW()` a cada 24h
- **Simulações Antigas:** Arquivar simulações de prospects não convertidos após 1 ano
- **Logs de Visualização:** Remover `video_visualizacoes` de vídeos deletados

### 9.3 Monitoramento

**Métricas Críticas:**
- Tempo de resposta das APIs (p95 < 200ms)
- Taxa de erro (< 0.1%)
- Uso de conexões DB (< 80% do pool)
- Taxa de sincronização 4C (> 95%)

**Alertas:**
- Onboarding parado há > 7 dias sem atividade
- Documentos reprovados > 3x sem aprovação
- Simulações não sincronizadas com 4C há > 1h

---

## 10. Glossário

| Termo | Definição |
|-------|-----------|
| **Lead/Prospect** | Potencial cliente que ainda não contratou |
| **CNAE** | Classificação Nacional de Atividades Econômicas |
| **4C** | Sistema de CRM comercial externo |
| **Domínio** | ERP contábil legacy do Grupo FN |
| **CS** | Customer Success (Sucesso do Cliente) |
| **NPS** | Net Promoter Score (métrica de satisfação) |
| **ETL** | Extract, Transform, Load (processo de importação) |
| **Singleton** | Collection com apenas 1 registro permitido |
| **Multi-CNPJ** | Cliente com múltiplas empresas/CNPJs |

---

## 11. Contatos e Suporte

**Equipe de Desenvolvimento:**
- Tech Lead: [nome]
- DBA: [nome]
- DevOps: [nome]

**Repositório:**
- GitHub: [URL]
- Documentação Online: [URL]

**Suporte:**
- Email: suporte@grupofn.com.br
- Slack: #plataforma-fn

---

**Última Atualização:** 03/12/2025  
**Próxima Revisão:** 03/01/2026
