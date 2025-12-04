# Instruções para Completar a Implementação

## ✅ **O QUE JÁ FOI FEITO:**

1. ✅ Campos adicionados na collection `servicos`:
   - imagem, subtitulo, conteudo_completo, sobre_servico
   - caracteristicas, beneficios (JSON)
   - cta_titulo, cta_texto, destaque

2. ✅ Campos adicionados em `configuracoes_globais`:
   - titulo_hero, subtitulo_hero
   - titulo_servicos, titulo_treinamentos

3. ✅ Página de listagem de serviços criada:
   - `frontend/src/pages/Gestao/ServicosListPage.jsx`

4. ✅ Serviço API criado:
   - `sobreNosService` em `api.js`

## 📋 **O QUE VOCÊ PRECISA FAZER:**

### 1. Criar Collection `sobre_nos` no Directus

**Opção A - Via Script PowerShell:**
```powershell
# 1. Edite o arquivo create_sobre_nos_collection.ps1
# 2. Substitua $ADMIN_TOKEN pelo seu token de admin
# 3. Execute:
.\create_sobre_nos_collection.ps1
```

**Opção B - Via Interface do Directus:**
1. Acesse o Directus Admin
2. Vá em **Settings > Data Model**
3. Clique em **Create Collection**
4. Nome: `sobre_nos`
5. Marque como **Singleton**
6. Adicione os campos conforme o script

### 2. Criar Páginas de Edição (Faltam)

As páginas abaixo precisam ser criadas baseadas nos exemplos existentes:

- `frontend/src/pages/Gestao/ServicoFormPage.jsx` (baseado em `ArtigoFormPage.jsx`)
- `frontend/src/pages/Gestao/SobreNosPage.jsx` (nova página)

### 3. Atualizar Rotas

Adicionar em `frontend/src/routes/gestaoRoutes.jsx`:
```javascript
import ServicosListPage from '../pages/Gestao/ServicosListPage';
import ServicoFormPage from '../pages/Gestao/ServicoFormPage';
import SobreNosPage from '../pages/Gestao/SobreNosPage';

// Adicionar nas rotas:
{ path: '/gestao/servicos', element: <ServicosListPage /> },
{ path: '/gestao/servicos/novo', element: <ServicoFormPage /> },
{ path: '/gestao/servicos/:id', element: <ServicoFormPage /> },
{ path: '/gestao/sobre-nos', element: <SobreNosPage /> },
```

### 4. Atualizar Páginas Públicas

Todas as páginas de serviços precisam buscar dados do Directus:
- `ConsultoriaPage.jsx`
- `BPOsPage.jsx`
- `RHPage.jsx`
- `BPOEstrategicoPage.jsx`
- `BPOFinanceiroPage.jsx`
- `ClickOnPage.jsx`
- `ContabilidadePage.jsx`
- `ComunidadeFNPage.jsx`

**Padrão a seguir:**
```javascript
const [servico, setServico] = useState(null);

useEffect(() => {
  const fetchServico = async () => {
    try {
      // Buscar serviço pela URL
      const res = await servicosService.listar({
        filter: { url: { _eq: '/servicos/consultoria' } },
        limit: 1
      });
      if (res.data.data && res.data.data.length > 0) {
        setServico(res.data.data[0]);
      }
    } catch (error) {
      console.error('Erro ao carregar serviço:', error);
    }
  };
  fetchServico();
}, []);
```

### 5. Atualizar HomePage

Atualizar `HomePage.jsx` para:
- Buscar títulos de `configuracoes_globais`
- Buscar conteúdo de "Sobre Nós" de `sobre_nos`

## 🎯 **PRIORIDADE:**

1. **Alta**: Criar collection `sobre_nos` no Directus
2. **Alta**: Criar `ServicoFormPage.jsx`
3. **Média**: Criar `SobreNosPage.jsx`
4. **Média**: Atualizar rotas
5. **Baixa**: Atualizar páginas públicas (podem funcionar com dados mockados por enquanto)

## 📝 **NOTAS:**

- A collection `sobre_nos` deve ser **Singleton** (apenas 1 registro)
- Os serviços são identificados pela URL (campo `url` na collection `servicos`)
- As páginas públicas devem ter fallback para conteúdo mockado caso não encontrem no Directus

