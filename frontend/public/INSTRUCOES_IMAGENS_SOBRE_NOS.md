# Instruções para Imagens do "Sobre Nós"

## Imagens Necessárias

As seguintes imagens devem ser salvas na pasta `frontend/public/`:

### 1. Foto do CEO - Fabinho Nascimento
- **Arquivo**: `fabinho-nascimento.jpg` ou `fabinho-nascimento.png`
- **Uso**: Seção CEO na página inicial
- **Dimensões recomendadas**: 400x500px (proporção vertical)
- **Localização no código**: `frontend/src/pages/Public/HomePage.jsx` linha ~XXX

### 2. Logos dos Serviços (opcional - para uso futuro)
- `logo-bpo-financeiro.png`
- `logo-bpo-estrategico.png`
- `logo-clickon-treinamentos.png`
- `logo-clickon-certificado.png`
- `logo-donna.png`

## Como Atualizar

1. Salve as imagens na pasta `frontend/public/`
2. Atualize a referência no código:
   - Para a foto do CEO, altere a linha em `HomePage.jsx`:
   ```jsx
   <img 
     src="/fabinho-nascimento.jpg" 
     alt="Fabinho Nascimento - CEO"
   />
   ```

## Nota

Atualmente, a foto do CEO está usando uma imagem placeholder do Unsplash. Substitua pela foto real quando disponível.

