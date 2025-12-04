# Análise: Gerenciamento de Conteúdo Público

## 📋 O que a equipe deve poder gerenciar no site público?

Baseado no **Mapa de Requisitos** e **Mapa Mental**, a equipe deve poder gerenciar:

### ✅ **Perfil Gestão (GS)** - Responsável por conteúdo público

#### 1. **Treinamentos** (GS-11, GS-12, GS-13, GS-14, GS-15, GS-16)
- ✅ **Vídeos**: Upload, descrição, sequência, visibilidade (cliente/prospect)
- ✅ **Artigos**: Upload, título, texto, imagens, visibilidade (cliente/prospect)
- ✅ **Perguntas Frequentes (FAQs)**: Cadastro, vinculação a vídeos, minutagem
- ✅ **Comentários em vídeos**: Aprovação/reprovação (GS-18)

**Status**: ✅ **IMPLEMENTADO**
- Páginas: `Gestao/VideosListPage`, `Gestao/VideoFormPage`
- Páginas: `Gestao/ArtigosListPage`, `Gestao/ArtigoFormPage`
- Páginas: `Gestao/FAQsListPage`, `Gestao/FAQFormPage`
- Páginas: `Gestao/ComentariosGestaoPage`

#### 2. **Slides e Posters** (GS-17)
- ✅ Inserir imagens
- ✅ Inserir/editar textos (título, descrição, formatação)
- ✅ Definir links
- ✅ Período de exibição (permanente ou por data)

**Status**: ✅ **IMPLEMENTADO**
- Páginas: `Gestao/SlidesListPage`, `Gestao/SlideFormPage`

#### 3. **Banners** (Usado na landing)
- ✅ Imagens, títulos, links, ordem, período de exibição

**Status**: ✅ **IMPLEMENTADO** (via `bannersService`)

### ✅ **Perfil Supervisor (SD)** - Responsável por serviços em destaque

#### 4. **Serviços em Destaque** (SD-15)
- ✅ Definir quais serviços aparecem em destaque

**Status**: ✅ **IMPLEMENTADO**
- Página: `Supervisor/ServicosDestaquePage`

#### 5. **Depoimentos** (SD-17)
- ✅ Criar e editar cards com depoimentos de clientes

**Status**: ✅ **IMPLEMENTADO**
- Páginas: `Supervisor/DepoimentosListPage`

### ⚠️ **O que FALTA implementar:**

#### 1. **Gerenciamento de Textos dos Serviços** ❌
- **Problema**: Os textos dos serviços (Consultoria, BPOs, etc.) estão hardcoded nas páginas
- **Solução necessária**: 
  - Collection `servicos` já existe e tem campos básicos
  - **FALTA**: Campos para conteúdo completo (texto longo, imagens, benefícios detalhados)
  - **FALTA**: Interface de edição para Gestão/Supervisor editar textos completos dos serviços

#### 2. **Gerenciamento de Imagens dos Serviços** ❌
- **Problema**: Imagens dos serviços estão usando placeholders do Unsplash
- **Solução necessária**:
  - Collection `servicos` precisa de campo `imagem` (FK para `directus_files`)
  - Interface para upload de imagens por serviço

#### 3. **Configurações Globais da Landing** ⚠️
- **Parcialmente implementado**:
  - ✅ Vídeo de apresentação (`configuracoes_globais.video_apresentacao_url`)
  - ✅ WhatsApp (`configuracoes_globais.whatsapp_suporte`)
  - ❌ **FALTA**: Títulos de banners/seções editáveis
  - ❌ **FALTA**: Textos da seção "Sobre Nós" editáveis

#### 4. **Seção "Sobre Nós"** ❌
- **Problema**: Texto hardcoded na `HomePage.jsx`
- **Solução necessária**: 
  - Collection `sobre_nos` ou campos em `configuracoes_globais`
  - Interface para editar timeline (O Início, Transformação, Presente/Futuro)
  - Upload de foto do CEO

## 📊 Resumo por Requisito

| Requisito | Perfil | Status | Observação |
|-----------|--------|--------|------------|
| GS-11: Upload vídeos | Gestão | ✅ | Implementado |
| GS-12: Visibilidade vídeos | Gestão | ✅ | Implementado |
| GS-13: Descrição vídeos | Gestão | ✅ | Implementado |
| GS-14: FAQs | Gestão | ✅ | Implementado |
| GS-15: Upload artigos | Gestão | ✅ | Implementado |
| GS-16: Conteúdo artigos | Gestão | ✅ | Implementado |
| GS-17: Slides/posters | Gestão | ✅ | Implementado |
| GS-18: Comentários | Gestão | ✅ | Implementado |
| SD-15: Serviços destaque | Supervisor | ✅ | Implementado |
| SD-17: Depoimentos | Supervisor | ✅ | Implementado |
| **Textos serviços** | Gestão/Supervisor | ❌ | **FALTA** |
| **Imagens serviços** | Gestão/Supervisor | ❌ | **FALTA** |
| **Sobre Nós editável** | Gestão | ❌ | **FALTA** |

## 🎯 Próximos Passos Recomendados

1. **Criar/Atualizar Collection `servicos`**:
   - Adicionar campo `conteudo_completo` (texto longo)
   - Adicionar campo `imagem` (FK para files)
   - Adicionar campo `beneficios` (JSON array)
   - Adicionar campo `caracteristicas` (JSON array)

2. **Criar Página de Edição de Serviços**:
   - `Gestao/ServicoFormPage.jsx` ou `Supervisor/ServicoFormPage.jsx`
   - Editor de texto rico para conteúdo completo
   - Upload de imagem
   - Campos para benefícios e características

3. **Criar Collection `sobre_nos`**:
   - Campos para cada etapa da timeline
   - Campo para foto do CEO
   - Interface de edição

4. **Atualizar `configuracoes_globais`**:
   - Campos para títulos editáveis de seções
   - Campos para textos de banners

## ✅ O que JÁ está funcionando

- ✅ Treinamentos (vídeos, artigos, FAQs) - CRUD completo
- ✅ Slides/Banners - CRUD completo
- ✅ Depoimentos - CRUD completo
- ✅ Serviços em destaque - Configuração
- ✅ Vídeo de apresentação - Configurável
- ✅ WhatsApp - Configurável

## ❌ O que PRECISA ser implementado

1. **CRUD completo de Serviços** (textos e imagens)
2. **Edição de "Sobre Nós"** (timeline e foto CEO)
3. **Títulos de seções editáveis** na landing

