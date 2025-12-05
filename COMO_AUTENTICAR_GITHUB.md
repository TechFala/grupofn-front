# Como Autenticar no GitHub para Push

## Problema
O erro "Repository not found" em repositório privado geralmente significa que o Git não está autenticado corretamente.

## Solução: Criar Token de Acesso Pessoal (PAT)

### 1. Criar Token no GitHub

1. Acesse: https://github.com/settings/tokens
2. Clique em **"Generate new token"** → **"Generate new token (classic)"**
3. Preencha:
   - **Note**: "Acesso repositório temporário Grupo FN"
   - **Expiration**: Escolha um prazo (ex: 90 dias)
   - **Scopes**: Marque pelo menos:
     - ✅ `repo` (acesso completo a repositórios privados)
4. Clique em **"Generate token"**
5. **COPIE O TOKEN** (você só verá ele uma vez!)

### 2. Usar o Token no Git

**Opção A: Inserir token quando pedir senha**

Quando fizer `git push`, use:
- **Username**: `PortfoliodoEdu` (seu usuário)
- **Password**: Cole o token (não sua senha do GitHub)

**Opção B: Configurar no remote (recomendado)**

```powershell
# Substitua SEU_TOKEN pelo token que você copiou
git remote set-url origin https://SEU_TOKEN@github.com/PortfoliodoEdu/repositorio_temporario_grupofn.git
```

**Opção C: Usar SSH (mais seguro a longo prazo)**

1. Gere uma chave SSH:
```powershell
ssh-keygen -t ed25519 -C "seu_email@exemplo.com"
```

2. Adicione a chave pública ao GitHub:
   - Copie o conteúdo de `~/.ssh/id_ed25519.pub`
   - Vá em: https://github.com/settings/keys
   - Clique em "New SSH key" e cole

3. Mude o remote para SSH:
```powershell
git remote set-url origin git@github.com:PortfoliodoEdu/repositorio_temporario_grupofn.git
```

## Testar

Depois de configurar, teste:
```powershell
git push -u origin main
```

