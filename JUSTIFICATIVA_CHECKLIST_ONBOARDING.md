# Justificativa: Checklist de Onboarding Antecipado

## Análise do Mapa de Requisitos

**Requisito GU-12:**
> "Na tela inicial o usuário terá acesso a uma página de Checklist de Onboarding Antecipado, no qual encontrará todas as informações referentes ao processo de onboarding, documentos necessários, entre outras informações."

## Interpretação

O requisito diz "Na tela inicial", mas não especifica se é:
- Tela inicial pública (landing page para prospects)
- Tela inicial do cliente logado (dashboard do cliente)

## Análise do Mapa Mental

No mapa mental, o "Checklist de onboarding antecipado" aparece na seção:
- **5. GU/Prospect** (linha 5.5)

Isso sugere que deveria estar disponível para prospects (usuários não logados).

## Argumentação do Usuário

O usuário questionou: **"não deveria ser só após fazer login?"**

### Argumentos a favor de ser apenas para usuários logados:

1. **Onboarding é um processo interno**: O onboarding é um processo que acontece APÓS o cliente fechar contrato com o Grupo FN. Prospects ainda não são clientes.

2. **Informações sensíveis**: O checklist contém informações detalhadas sobre documentos, processos internos, e etapas específicas do onboarding. Isso faz mais sentido para clientes que já estão no processo.

3. **Experiência do usuário**: Prospects não logados ainda estão na fase de avaliação/simulação. Mostrar detalhes do onboarding pode ser prematuro e confuso.

4. **Fluxo lógico**: 
   - Prospect → Simulação → Contato → Contrato → **Onboarding**
   - O checklist faz sentido na fase de onboarding, não antes

5. **Seção CL (Cliente) no mapa mental**: O mapa mental tem uma seção específica para "Cliente" com onboarding detalhado. Isso sugere que o checklist detalhado é para clientes logados.

## Decisão

**Remover o Checklist de Onboarding da landing page pública.**

O checklist deve estar disponível apenas para:
- Clientes logados (na área do cliente)
- Pode ser acessado via menu do cliente após login

A landing page pública deve focar em:
- Apresentação institucional
- Simulação de planos
- Contato/WhatsApp
- Treinamentos públicos
- Serviços oferecidos

## Implementação

- ✅ Removido da `HomePage.jsx` (landing page pública)
- O checklist permanece acessível via rota `/checklist-onboarding` para usuários logados
- Pode ser adicionado ao menu do cliente no futuro se necessário

