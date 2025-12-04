# Instruções para Header Público

## Imagem Necessária

A imagem do logo do header deve ser salva em:
- **Arquivo**: `frontend/public/Camada_1-2-300x78.webp`
- **Dimensões**: 300x78px (ou proporção similar)
- **Formato**: WebP (ou PNG/JPG se necessário)

## Fallback

Se a imagem não estiver disponível, o componente usará automaticamente `/logo-fn.svg` como fallback.

## Estrutura do Menu

O header público inclui:
- **Logo**: Link para a página inicial
- **Menu Principal**:
  - Grupo FN (Home)
  - Sobre Nós (link âncora para seção na landing)
  - Soluções (dropdown com submenu)
  - Blog
- **Botão Contato**: Link para `/contato`

## Menu Dropdown "Soluções"

O dropdown inclui:
- BPO Estratégico → `/servicos/bpo-estrategico`
- BPO Financeiro → `/servicos/bpo-financeiro`
- BPO RH → `/servicos/rh`
- Soluções BPO → `/servicos/bpos`
- ClickOn → `/servicos/clickon`
- Comunidade FN → `/servicos/comunidade-fn`
- Contabilidade → `/servicos/contabilidade`
- Consultoria → `/servicos/consultoria`

## Responsividade

- **Desktop**: Menu horizontal completo com dropdown ao hover
- **Tablet/Mobile**: Menu hamburger com menu lateral expansível

## Uso

O `PublicHeader` já está integrado na `HomePage`. Para usar em outras páginas públicas, importe:

```jsx
import PublicHeader from '../../components/Layout/PublicHeader';

// No componente:
<PublicHeader />
```

