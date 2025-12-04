# 🔄 IMPORTANTE: Reiniciar Servidor após alterar .env

## ⚠️ Problema

O Vite **NÃO** recarrega variáveis do arquivo `.env` automaticamente. Você **DEVE** reiniciar o servidor após qualquer alteração no `.env`.

## ✅ Solução

### 1. Pare o servidor completamente
- Pressione `Ctrl + C` no terminal onde o `npm run dev` está rodando
- Aguarde até ver a mensagem confirmando que o servidor parou

### 2. Inicie novamente
```bash
npm run dev
```

### 3. Verifique no console do navegador
Após reiniciar, abra o console do navegador (F12) e você deve ver:
```
🔗 Directus URL configurada: http://135.181.144.117:8055
📋 VITE_DIRECTUS_URL do .env: http://135.181.144.117:8055
```

Se ainda aparecer `localhost:8055`, significa que:
- O servidor não foi reiniciado corretamente
- Ou há um problema com o arquivo `.env`

## 📝 Formato correto do arquivo .env

O arquivo `.env` deve conter **APENAS** esta linha (sem espaços extras, sem quebras de linha no final):

```
VITE_DIRECTUS_URL=http://135.181.144.117:8055
```

**NÃO** inclua:
- ❌ Espaços antes ou depois do `=`
- ❌ Quebras de linha extras
- ❌ Comentários na mesma linha
- ❌ Outras variáveis que não começam com `VITE_`

## 🔍 Como verificar se está funcionando

1. Reinicie o servidor (`Ctrl + C` e depois `npm run dev`)
2. Abra o navegador em `http://localhost:3000`
3. Abra o console (F12)
4. Procure pela mensagem: `🔗 Directus URL configurada: http://135.181.144.117:8055`
5. Se aparecer `localhost:8055`, o `.env` não está sendo lido

## 🛠️ Se ainda não funcionar

1. **Limpe o cache do Vite:**
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

2. **Verifique se o arquivo está na pasta correta:**
   - Deve estar em: `frontend/.env`
   - Não em: `frontend/src/.env` ou outra pasta

3. **Verifique o formato do arquivo:**
   - Abra o `.env` em um editor de texto simples (Notepad++)
   - Certifique-se de que não há caracteres invisíveis
   - Salve como UTF-8 sem BOM

