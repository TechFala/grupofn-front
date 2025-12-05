# 📸 Instruções para Atualizar Foto do Fabinho

## Opção 1: Salvar Localmente (Mais Rápido)

1. Salve a nova foto do Fabinho como:
   - **Nome do arquivo**: `fabinho-nascimento.jpg`
   - **Localização**: `frontend/public/fabinho-nascimento.jpg`
   - **Formato**: JPG ou PNG (recomendado JPG para menor tamanho)

2. A foto será automaticamente usada no site (já está configurada no código)

## Opção 2: Upload no Directus (Recomendado para Produção)

1. Acesse o Directus: `http://135.181.144.117:8055/admin`
2. Vá em **File Library**
3. Faça upload da foto do Fabinho
4. Copie o **ID do arquivo** (UUID)
5. Vá em **Content Module** → **Sobre Nós**
6. No campo **Foto do CEO**, selecione o arquivo que você fez upload
7. Salve

A foto será carregada automaticamente do Directus no site.

## Localização no Código

A foto é usada em:
- `frontend/src/pages/Public/HomePage.jsx` (linhas 214, 217, 332)

## Tamanho Recomendado

- **Dimensões**: 400x500px ou proporção similar
- **Formato**: JPG (melhor compressão)
- **Tamanho do arquivo**: Máximo 500KB

