# Diagrama Entidade-Relacionamento - Plataforma FN
**Data:** 03/12/2025  
**Versão:** 1.0  

## Visão Geral
Este diagrama representa a estrutura completa do banco de dados da Plataforma FN, incluindo todas as entidades e seus relacionamentos.

---

## Diagrama Mermaid

```mermaid
erDiagram
    %% === GESTÃO DE LEADS E COMERCIAL ===
    LEADS {
        int id PK
        string nome
        string email
        string telefone
        string cpf
        string logradouro
        string cidade
        string uf
        string cep
        string status
        string origem
        uuid responsavel_comercial FK
    }
    
    INTERACOES_LEADS {
        int id PK
        int lead_id FK
        string tipo
        text resumo
        timestamp data_interacao
        uuid responsavel_id FK
    }
    
    SIMULACOES {
        int id PK
        int questionario_id FK
        int lead_id FK
        int plano_sugerido_id FK
        string lead_nome
        string lead_email
        json resultado_json
        decimal valor_estimado
        string status
        boolean sincronizado_4c
        timestamp data_sincronizacao_4c
        string id_externo_4c
    }
    
    %% === CLIENTES E EMPRESAS ===
    CLIENTES {
        int id PK
        int usuario_id FK
        string razao_social
        string cnpj
        string regime_tributario
        string segmento
        uuid responsavel_comercial_id FK
        uuid responsavel_cs_id FK
        uuid responsavel_operacional_id FK
        string tipo_contrato
        string status
    }
    
    EMPRESAS {
        int id PK
        int cliente_id FK
        int cnae_principal_id FK
        string razao_social
        string cnpj
        string inscricao_estadual
        string regime_tributario
        string porte
        string grupo_economico
        string motivo_saida
    }
    
    SOCIOS {
        int id PK
        int empresa_id FK
        string nome
        string cpf
        string email
        string telefone
        decimal percentual_participacao
    }
    
    CNAES {
        int id PK
        string codigo
        string descricao
    }
    
    %% === ONBOARDING ===
    ONBOARDING {
        int id PK
        int empresa_id FK
        string etapa_atual
        json datas
        uuid criado_por FK
    }
    
    ONBOARDING_DOCS {
        int id PK
        int onboarding_id FK
        int tipo_documento_id FK
        string nome
        string status
        text justificativa
        string tipo_documento
        uuid arquivo FK
    }
    
    UPLOAD_TOKENS {
        int id PK
        int onboarding_id FK
        string token
        timestamp data_validade
        string status
        json documentos_solicitados
    }
    
    HISTORICO_ONBOARDING {
        int id PK
        int onboarding_id FK
        string acao
        text descricao
        uuid usuario_id FK
        timestamp data_acao
    }
    
    MARCOS_ONBOARDING {
        int id PK
        string nome
        int percentual_gatilho
        text mensagem_notificacao
        boolean enviar_email
        boolean enviar_whatsapp
    }
    
    STATUS_CUSTOMIZADOS {
        int id PK
        string nome
        string finalidade
        string cor
        boolean ativo
    }
    
    %% === PLANOS E QUESTIONÁRIOS ===
    PLANOS {
        int id PK
        string nome
        decimal preco
        text funcionalidades
        int pontuacao_minima
        string status
    }
    
    QUESTIONARIOS {
        int id PK
        string nome
        string tipo
        text descricao
        string status
    }
    
    PERGUNTAS {
        int id PK
        int questionario_id FK
        string texto
        string tipo
        json opcoes
        boolean obrigatoria
        string status
    }
    
    RESPOSTAS_PESQUISAS {
        int id PK
        int cliente_id FK
        int questionario_id FK
        json respostas_json
        int nps_score
    }
    
    %% === TREINAMENTOS E CONTEÚDO ===
    VIDEOS {
        int id PK
        int modulo_id FK
        string titulo
        text descricao
        string url
        int duracao_segundos
        int ordem
        string modulo
        boolean exclusivo_cliente
        string status
        uuid criado_por FK
    }
    
    MODULOS_TREINAMENTO {
        int id PK
        string nome
        int ordem
    }
    
    VIDEO_VISUALIZACOES {
        int id PK
        int video_id FK
        int usuario_id FK
        timestamp data_visualizacao
        boolean assistido_completo
    }
    
    COMENTARIOS_VIDEOS {
        int id PK
        int video_id FK
        uuid usuario_id FK
        text comentario
        string status
    }
    
    ARTIGOS {
        int id PK
        string titulo
        text conteudo
        string imagem_capa
        string categoria
        boolean exclusivo_cliente
        int visualizacoes
        string status
        uuid criado_por FK
    }
    
    FAQS {
        int id PK
        int video_id FK
        string pergunta
        text resposta
        string minutagem
        boolean ativo
    }
    
    %% === MARKETING E COMUNICAÇÃO ===
    BANNERS {
        int id PK
        uuid imagem FK
        string titulo
        string link
        boolean ativo
        int ordem
        string dispositivo
    }
    
    AVISOS_CLIENTES {
        int id PK
        string titulo
        text mensagem
        timestamp data_envio
        string status
        json destinatarios_filtro
    }
    
    AVISOS_LEITURA {
        int id PK
        int aviso_id FK
        uuid usuario_id FK
        timestamp data_leitura
    }
    
    DEPOIMENTOS {
        int id PK
        string nome_cliente
        string empresa
        text texto
        uuid foto FK
        boolean ativo
    }
    
    %% === DOCUMENTOS E REGRAS ===
    TIPOS_DOCUMENTOS {
        int id PK
        string nome
        text descricao
    }
    
    REGRAS_DOCUMENTOS {
        int id PK
        int tipo_documento_id FK
        string regime_tributario
        string tipo_documento
        boolean obrigatorio
    }
    
    %% === AUDITORIA ===
    AUDITORIA_PLANOS {
        int id PK
        int plano_id FK
        int usuario_id FK
        string campo_alterado
        text valor_anterior
        text valor_novo
        timestamp data_alteracao
    }
    
    %% === CONFIGURAÇÕES ===
    CONFIGURACOES_GLOBAIS {
        int id PK
        string link_portal_cliente
        string link_sieg
        string link_unicont
        text texto_boas_vindas
        string whatsapp_suporte
    }
    
    %% === RELACIONAMENTOS ===
    
    %% Leads e Comercial
    LEADS ||--o{ INTERACOES_LEADS : "tem histórico"
    LEADS ||--o{ SIMULACOES : "realiza"
    QUESTIONARIOS ||--o{ SIMULACOES : "gera"
    PLANOS ||--o{ SIMULACOES : "sugerido em"
    
    %% Clientes e Empresas
    CLIENTES ||--o{ EMPRESAS : "possui"
    EMPRESAS ||--o{ SOCIOS : "tem"
    CNAES ||--o{ EMPRESAS : "classifica"
    
    %% Onboarding
    EMPRESAS ||--|| ONBOARDING : "passa por"
    ONBOARDING ||--o{ ONBOARDING_DOCS : "requer"
    ONBOARDING ||--o{ UPLOAD_TOKENS : "gera"
    ONBOARDING ||--o{ HISTORICO_ONBOARDING : "registra"
    TIPOS_DOCUMENTOS ||--o{ ONBOARDING_DOCS : "categoriza"
    TIPOS_DOCUMENTOS ||--o{ REGRAS_DOCUMENTOS : "define obrigatoriedade"
    
    %% Questionários
    QUESTIONARIOS ||--o{ PERGUNTAS : "contém"
    QUESTIONARIOS ||--o{ RESPOSTAS_PESQUISAS : "respondido em"
    CLIENTES ||--o{ RESPOSTAS_PESQUISAS : "responde"
    
    %% Treinamentos
    MODULOS_TREINAMENTO ||--o{ VIDEOS : "agrupa"
    VIDEOS ||--o{ VIDEO_VISUALIZACOES : "registra views"
    VIDEOS ||--o{ COMENTARIOS_VIDEOS : "recebe"
    VIDEOS ||--o{ FAQS : "esclarece"
    
    %% Notificações
    AVISOS_CLIENTES ||--o{ AVISOS_LEITURA : "rastreado por"
    
    %% Auditoria
    PLANOS ||--o{ AUDITORIA_PLANOS : "auditado em"
```

---

## Legenda de Relacionamentos

| Símbolo | Significado |
|---------|-------------|
| `||--o{` | Um para muitos (obrigatório - opcional) |
| `||--||` | Um para um (obrigatório - obrigatório) |
| `}o--o{` | Muitos para muitos |

---

## Cores e Agrupamentos

### 🔵 Módulo Comercial (Azul)
- `leads`, `interacoes_leads`, `simulacoes`

### 🟢 Módulo Cliente (Verde)
- `clientes`, `empresas`, `socios`, `cnaes`

### 🟡 Módulo Onboarding (Amarelo)
- `onboarding`, `onboarding_docs`, `upload_tokens`, `historico_onboarding`, `marcos_onboarding`

### 🟣 Módulo Treinamento (Roxo)
- `videos`, `modulos_treinamento`, `artigos`, `faqs`, `comentarios_videos`, `video_visualizacoes`

### 🟠 Módulo Comunicação (Laranja)
- `banners`, `avisos_clientes`, `avisos_leitura`, `depoimentos`

### ⚫ Módulo Configurações (Cinza)
- `planos`, `questionarios`, `perguntas`, `tipos_documentos`, `regras_documentos`, `status_customizados`, `configuracoes_globais`

---

## Principais Integrações Externas

1. **Sistema 4C** - Sincronização via `simulacoes` (campos: `sincronizado_4c`, `id_externo_4c`)
2. **Sistema Domínio** - Importação de dados em `empresas`
3. **Power BI** - Consumo de dados de todas as collections para dashboards
4. **WhatsApp** - Envio de notificações via `avisos_clientes` e chat com CS
5. **Portal/Sieg/Unicont** - Links configurados em `configuracoes_globais`

---

**Observações:**
- Todos os relacionamentos de usuário (criado_por, responsavel, etc.) apontam para `directus_users` (collection nativa do Directus)
- Arquivos (imagem, foto, arquivo) apontam para `directus_files` (collection nativa do Directus)
- Campos `data_criacao` e `data_atualizacao` existem em todas as collections mas não foram representados no diagrama para clareza visual
