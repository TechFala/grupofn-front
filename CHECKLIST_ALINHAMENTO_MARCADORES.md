# Checklist de Investigação - Alinhamento dos Marcadores

## Problema
Os marcadores (círculos) estão aparecendo em diagonal, não alinhados na mesma linha horizontal.

## Checklist de Verificação

### 1. Container Principal
- [ ] `.timeline-progress-bar` tem altura suficiente (48px) para acomodar os marcadores maiores (26px)
- [ ] Container não tem `display: flex` ou outras propriedades que possam afetar o posicionamento
- [ ] `overflow: visible` está ativo para não cortar os marcadores

### 2. Linha Base (Track)
- [ ] `.timeline-track` está centralizado verticalmente no container
- [ ] Usa `top: 50%` e `transform: translateY(-50%)` para centralização
- [ ] Altura fixa de 12px

### 3. Barra de Preenchimento (Fill)
- [ ] `.timeline-fill` usa o mesmo método de centralização que o track
- [ ] `top: 50%` e `transform: translateY(-50%)`
- [ ] Mesma altura do track (12px)

### 4. Marcadores (Markers)
- [ ] Todos os `.timeline-marker` usam `top: 50%` e `transform: translate(-50%, -50%)`
- [ ] Nenhum marcador tem `margin-top` ou `margin-bottom` que possa deslocar
- [ ] Nenhum marcador tem `vertical-align` ou outras propriedades que possam afetar
- [ ] O `left` é definido apenas via inline style (não via CSS)

### 5. Ícone de Progresso
- [ ] `.timeline-progress-icon` usa o mesmo método de centralização
- [ ] `top: 50%` e `transform: translate(-50%, -50%)`
- [ ] Não tem margens ou paddings extras

### 6. Possíveis Conflitos
- [ ] Verificar se há CSS de outros arquivos afetando
- [ ] Verificar se há JavaScript alterando estilos inline
- [ ] Verificar se há transformações CSS conflitantes
- [ ] Verificar se o container pai tem propriedades que afetam o posicionamento

## Solução Proposta
Refazer completamente o CSS usando uma abordagem mais simples e direta, garantindo que todos os elementos compartilhem exatamente o mesmo ponto de referência vertical.

