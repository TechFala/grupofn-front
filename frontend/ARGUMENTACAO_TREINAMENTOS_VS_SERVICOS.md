# Argumentação: Treinamentos Educativos vs Serviços Comerciais

## 🎯 DIFERENÇA FUNDAMENTAL

### Treinamentos Educativos (Conteúdo)
- **Propósito**: Educação e capacitação gratuita
- **Natureza**: Conteúdo consumível (vídeos, artigos, FAQs)
- **Acesso**: Livre para todos (GU-11)
- **Objetivo**: Ajudar usuários a aprender
- **Não gera receita direta**: É um benefício/valor agregado

### Serviços Comerciais (ClickOn, Consultoria, BPOs, etc.)
- **Propósito**: Soluções empresariais contratáveis
- **Natureza**: Produtos/serviços comerciais
- **Acesso**: Após contratação/negociação
- **Objetivo**: Gerar negócios e receita
- **Gera receita**: São produtos vendidos

## 📋 CONFORME MAPA DE REQUISITOS

### GU-11: Treinamentos (Conteúdo Educativo)
> "Na tela inicial o usuário poderá realizar treinamentos por meio de vídeos, artigos e Perguntas Frequentes que estejam disponíveis."

**Análise**: 
- Menciona "treinamentos" como conteúdo educativo
- Não menciona que deve estar na seção de serviços
- É uma funcionalidade separada

### GU-13: Nossos Serviços
> "Na tela inicial o usuário poderá acessar a opção Nossos Serviços, na qual será apresentado as opções de serviços oferecidos pelo Grupo FN."

**Análise**:
- Foca em "serviços oferecidos" (comerciais)
- Não menciona conteúdo educativo
- É uma seção comercial

## 🏗️ ARQUITETURA DE INFORMAÇÃO

### Princípio de Separação de Responsabilidades
- **Serviços**: Seção comercial → "O que posso contratar?"
- **Conteúdo Educativo**: Seção informativa → "O que posso aprender?"

### Experiência do Usuário
- Usuário procurando **contratar** → vai em "Serviços"
- Usuário procurando **aprender** → vai em "Conteúdo Educativo"
- Misturar os dois cria confusão cognitiva

## ✅ RECOMENDAÇÃO FINAL

**Treinamentos Educativos NÃO devem estar na mesma seção que Serviços porque:**

1. **Propósitos diferentes**: Um é comercial, outro é educativo
2. **Requisitos separados**: GU-11 e GU-13 são requisitos distintos
3. **UX melhor**: Separação clara melhora navegação
4. **Evita confusão**: ClickOn (serviço) vs Treinamentos (conteúdo) são coisas diferentes

**Estrutura Recomendada:**
- **Seção "Nossos Serviços"**: Apenas serviços comerciais
- **Seção "Conteúdo Educativo"** ou **"Materiais de Aprendizado"**: Vídeos, artigos, FAQs
- **Serviço ClickOn**: Dentro de "Nossos Serviços" (é um serviço comercial)

