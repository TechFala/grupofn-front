# 🔧 Configurar URL do Directus

## ⚠️ Problema Atual

O frontend está tentando se conectar ao Directus em `http://localhost:8055`, mas o Directus está rodando em um **VPS**.

## ✅ Solução

### 1. Criar arquivo `.env.local` na pasta `frontend`

Crie um arquivo chamado `.env.local` na pasta `frontend` com o seguinte conteúdo:

```env
# URL do Directus (VPS)
# Substitua pelo IP ou domínio do seu servidor Directus
VITE_DIRECTUS_URL=http://SEU_IP_VPS:8055
```

**Exemplos:**

Se o Directus estiver em um IP específico:
```env
VITE_DIRECTUS_URL=http://192.168.1.100:8055
```

Se o Directus estiver em um domínio:
```env
VITE_DIRECTUS_URL=https://directus.seudominio.com
```

### 2. Reiniciar o servidor de desenvolvimento

Após criar o arquivo `.env.local`:

1. **Pare o servidor** (Ctrl+C no terminal)
2. **Inicie novamente:**
   ```bash
   npm run dev
   ```

### 3. Verificar se funcionou

Abra o console do navegador (F12) e verifique se os erros `ERR_CONNECTION_REFUSED` desapareceram.

---

## 📝 Nota Importante

- O arquivo `.env.local` não deve ser commitado no Git (já está no `.gitignore`)
- Se você não souber o IP do VPS, verifique com o administrador do servidor
- Se o Directus estiver em HTTPS, use `https://` em vez de `http://`

---

## 🔍 Como descobrir o IP do VPS

Se você não souber o IP do VPS onde o Directus está rodando:

1. **Acesse o servidor VPS via SSH**
2. **Execute:**
   ```bash
   hostname -I
   ```
   ou
   ```bash
   ip addr show
   ```
3. **Use o IP retornado** no arquivo `.env.local`

---

## ⚠️ CORS (Se necessário)

Se mesmo após configurar a URL você ainda tiver erros de CORS, será necessário configurar o Directus para aceitar requisições do frontend.

No servidor Directus, adicione no arquivo `.env`:

```env
CORS_ENABLED=true
CORS_ORIGIN=http://localhost:3000
```

Ou se o frontend estiver em outro domínio:
```env
CORS_ENABLED=true
CORS_ORIGIN=https://seudominio.com
```

