# Instruções para Substituição dos Logos

## 📁 Localização dos Arquivos

Os logos devem ser colocados na pasta `frontend/public/`:

- `logo-fn.svg` - Logo principal (usado no Header)
- `logo-fn-full.svg` - Logo completo com texto (usado no LoginPage)
- `logo-fn-splash.svg` - Logo para splash/loading screens

## 🎨 Logos Necessários

Com base nas imagens fornecidas, você precisa criar/substituir os seguintes arquivos:

### 1. Logo Principal (Header)
- **Arquivo:** `logo-fn.svg`
- **Uso:** Header da aplicação (barra superior)
- **Descrição:** Símbolo abstrato F/N em branco sobre fundo transparente
- **Tamanho recomendado:** 40x40px a 80x80px

### 2. Logo Completo (LoginPage)
- **Arquivo:** `logo-fn-full.svg` ou usar `logo-fn.svg` com texto separado
- **Uso:** Página de login (lado esquerdo)
- **Descrição:** Logo com fundo azul (#0B15A9) e texto "Grupo FN" em branco
- **Tamanho recomendado:** 200x200px ou maior

### 3. Logo Splash (Loading)
- **Arquivo:** `logo-fn-splash.svg`
- **Uso:** Tela de carregamento/splash
- **Descrição:** Logo abstrato 3D em azul sobre fundo preto, com texto "GrupoFN" e "Hub de Soluções Empresariais"
- **Tamanho recomendado:** 400x300px ou maior

## 🔄 Como Substituir

1. Exporte os logos fornecidos nos formatos SVG (preferencial) ou PNG
2. Renomeie os arquivos conforme os nomes acima
3. Coloque-os na pasta `frontend/public/`
4. Os componentes já estão configurados para usar esses arquivos

## 📝 Notas

- Formatos aceitos: SVG (recomendado), PNG, JPG
- Para SVG: mantenha o viewBox e dimensões adequadas
- Para PNG/JPG: use alta resolução (2x ou 3x para retina displays)
- Os arquivos SVG atuais são placeholders - substitua pelos logos oficiais

