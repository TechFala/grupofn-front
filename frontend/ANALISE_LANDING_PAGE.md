# Análise Crítica: Landing Page vs Mapa de Requisitos

## 🔍 Análise dos Requisitos (GU - General Users)

### O que DEVE estar na Landing (conforme GU-6 a GU-13):

1. **GU-6**: Apresentação Institucional do Grupo FN (vídeo, imagens, textos) ✅
2. **GU-7**: Simulação de planos FN (questionário) ✅
3. **GU-10**: Contato via WhatsApp ✅
4. **GU-11**: Treinamentos (vídeos, artigos, FAQs) - **MAS ATENÇÃO**: Isso é para conteúdo educativo, não o serviço ClickOn
5. **GU-12**: Checklist de Onboarding Antecipado ✅
6. **GU-13**: Nossos Serviços (apresentação dos serviços oferecidos) ✅

## ⚠️ PROBLEMAS IDENTIFICADOS

### 1. Confusão entre "Treinamentos" (conteúdo) vs "ClickOn" (serviço)

**Situação atual:**
- Landing tem seção "Treinamentos Disponíveis" (conteúdo educativo)
- Landing tem card "Treinamentos" que leva para `/treinamentos` (conteúdo educativo)
- Mas também existe o serviço **ClickOn – Treinamento** que é um SERVIÇO COMERCIAL

**Análise:**
- **Treinamentos (conteúdo)**: Vídeos, artigos, FAQs educativos - DEVE estar na landing (GU-11)
- **ClickOn (serviço)**: Serviço comercial de treinamento - DEVE estar em "Nossos Serviços", não como conteúdo educativo

**Recomendação:**
- Manter seção de treinamentos educativos na landing (conforme GU-11)
- Adicionar ClickOn como um serviço em "Nossos Serviços"
- Renomear para evitar confusão: "Conteúdo Educativo" ou "Materiais de Aprendizado"

### 2. Serviços Faltando

**Serviços mencionados no mapa mental e requisitos:**
1. ✅ Contabilidade Consultiva (Consultoria)
2. ✅ BPO Estratégico (dentro de BPOs)
3. ✅ BPO RH
4. ✅ BPO Financeiro (dentro de BPOs)
5. ❌ **ClickOn – Treinamento** (FALTANDO como serviço)
6. ❌ **Tributação e Legalização** (FALTANDO)
7. ❌ **Certificado Digital** (FALTANDO)
8. ❌ **FN EUA** (FALTANDO)

### 3. Páginas Individuais para Cada Serviço?

**Análise crítica:**

**ARGUMENTOS CONTRA páginas individuais:**
- Mapa de Requisitos (GU-13) diz apenas: "será apresentado as opções de serviços oferecidos"
- Não menciona páginas detalhadas individuais
- Landing page deve ser objetiva e direta
- Muitas páginas podem confundir o usuário

**ARGUMENTOS A FAVOR:**
- SEO: Páginas individuais melhoram indexação
- Marketing: Cada serviço pode ter sua própria estratégia
- Experiência: Usuário pode se aprofundar se quiser

**RECOMENDAÇÃO REALISTA:**
- **Landing**: Cards com resumo de cada serviço + link para página de serviços
- **Página /servicos**: Lista completa com descrições mais detalhadas
- **Páginas individuais**: APENAS para serviços principais/complexos que precisam de explicação detalhada:
  - Consultoria (já existe)
  - BPOs (já existe - genérico)
  - ClickOn (se for muito diferente dos treinamentos educativos)

**Serviços que NÃO precisam de página individual:**
- Certificado Digital (pode ser apenas um card)
- Tributação e Legalização (pode ser apenas um card)
- FN EUA (pode ser apenas um card)

## 📋 O QUE DEVERIA ESTAR NA LANDING (Conforme Requisitos)

### Seções Obrigatórias:
1. ✅ Hero com apresentação institucional
2. ✅ Vídeo de apresentação (se configurado)
3. ✅ Sobre Nós (história do Grupo FN)
4. ✅ Simulação de Planos (GU-7)
5. ✅ Nossos Serviços - Cards com todos os serviços (GU-13)
6. ✅ Checklist de Onboarding Antecipado (GU-12)
7. ✅ Contato WhatsApp (GU-10)
8. ⚠️ **Treinamentos/Conteúdo Educativo** (GU-11) - mas renomear para evitar confusão

### Seções Opcionais (não mencionadas explicitamente):
- Banners/Slides (útil para marketing)
- Depoimentos (útil para conversão)

## 🎯 RECOMENDAÇÕES FINAIS

1. **Remover confusão de treinamentos:**
   - Renomear seção de treinamentos para "Conteúdo Educativo" ou "Materiais de Aprendizado"
   - Adicionar ClickOn como serviço em "Nossos Serviços"

2. **Completar serviços faltantes:**
   - Adicionar cards para: ClickOn, Tributação e Legalização, Certificado Digital, FN EUA

3. **Simplificar estrutura:**
   - Manter apenas páginas individuais para serviços principais
   - Serviços menores podem ser apenas cards expandidos na página /servicos

4. **Focar na landing:**
   - Landing deve ser objetiva e direcionar para ações (simular, conhecer serviços, contatar)
   - Detalhes ficam nas páginas específicas

