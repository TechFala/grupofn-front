# Solução Rápida: Autenticar no GitHub

## Passo 1: Criar Token de Acesso

1. Acesse: https://github.com/settings/tokens/new
2. **Note**: "Grupo FN - Repositório Temporário"
3. **Expiration**: 90 dias (ou mais)
4. Marque: ✅ **repo** (acesso completo)
5. Clique em **"Generate token"**
6. **COPIE O TOKEN** (exemplo: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`)

## Passo 2: Configurar no Git

Execute no PowerShell (substitua SEU_TOKEN pelo token copiado):

```powershell
git remote set-url origin https://SEU_TOKEN@github.com/PortfoliodoEdu/repositorio_temporario_grupofn.git
```

## Passo 3: Fazer Push

```powershell
git push -u origin main
```

---

## Alternativa: Limpar Credenciais Antigas

Se preferir inserir o token manualmente quando pedir:

```powershell
# Limpar credenciais antigas do GitHub
cmdkey /delete:git:https://github.com

# Depois fazer push (vai pedir usuário e senha)
# Username: PortfoliodoEdu
# Password: Cole o token (não sua senha)
git push -u origin main
```

