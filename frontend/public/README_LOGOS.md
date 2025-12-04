# 📸 Logos do Grupo FN

## 📁 Arquivos de Logo

Esta pasta contém os arquivos de logo da plataforma. Os logos devem ser fornecidos nos seguintes formatos:

### Logos Necessários

1. **`logo-fn.svg`** - Logo principal
   - Uso: Header da aplicação
   - Formato: SVG (preferencial) ou PNG
   - Tamanho: 40x40px a 80x80px
   - Fundo: Transparente
   - Descrição: Símbolo abstrato F/N em branco

2. **`logo-fn-full.svg`** - Logo completo
   - Uso: Página de login
   - Formato: SVG (preferencial) ou PNG
   - Tamanho: 200x200px ou maior
   - Fundo: Azul (#0B15A9) ou transparente
   - Descrição: Logo com texto "Grupo FN" em branco sobre fundo azul

3. **`logo-fn-splash.svg`** - Logo splash/loading
   - Uso: Tela de carregamento
   - Formato: SVG (preferencial) ou PNG
   - Tamanho: 400x300px ou maior
   - Fundo: Preto ou transparente
   - Descrição: Logo abstrato 3D em azul com texto "GrupoFN" e "Hub de Soluções Empresariais"

## 🔄 Como Substituir

1. Exporte os logos oficiais nos formatos SVG ou PNG
2. Renomeie os arquivos conforme os nomes acima
3. Coloque-os nesta pasta (`frontend/public/`)
4. Os componentes já estão configurados para usar esses arquivos automaticamente

## 📝 Notas Importantes

- **SVG é preferencial** para melhor qualidade e escalabilidade
- Para PNG: use alta resolução (2x ou 3x para telas retina)
- Mantenha as proporções originais dos logos
- Os arquivos SVG atuais são **placeholders** - substitua pelos logos oficiais

## 🎨 Onde os Logos são Usados

- **Header**: `logo-fn.svg` - Barra superior de navegação
- **LoginPage**: `logo-fn-full.svg` - Lado esquerdo da página de login
- **SplashScreen**: `logo-fn-splash.svg` - Tela de carregamento inicial
- **LoadingSpinner**: `logo-fn.svg` - Opcional, quando `showLogo={true}`

