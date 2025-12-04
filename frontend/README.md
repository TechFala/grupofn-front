# Frontend - Plataforma FN

Frontend da Plataforma FN desenvolvido com React e estilizado com CSS customizado usando a paleta de cores do projeto.

## 🎨 Paleta de Cores

- **Primary:** `#0B15A9` (Azul escuro)
- **Primary Light:** `#7689FF` (Azul claro)
- **White:** `#FFFFFF` (Branco)
- **Accent:** `#F1B7A1` (Rosa/Salmão claro)
- **Dark:** `#252931` (Cinza escuro)

## 📁 Estrutura de Pastas

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   └── Layout/         # Header, Sidebar, etc.
│   ├── pages/              # Páginas/Telas
│   │   ├── Auth/          # Telas de autenticação
│   │   ├── Public/        # Telas públicas
│   │   ├── Admin/         # Telas do administrador
│   │   ├── Gestao/        # Telas da gestão
│   │   ├── Comercial/     # Telas do comercial
│   │   ├── Supervisor/    # Telas do supervisor
│   │   ├── CS/            # Telas do sucesso do cliente
│   │   └── Cliente/       # Telas do cliente
│   ├── styles/            # Estilos globais
│   │   ├── colors.css     # Variáveis de cores
│   │   └── global.css     # Estilos globais
│   └── App.jsx            # Componente principal
└── README.md
```

## 🚀 Como Usar

### Instalação

```bash
# Instalar dependências (quando usar npm/yarn)
npm install
# ou
yarn install
```

### Desenvolvimento

```bash
npm start
# ou
yarn start
```

### Build para Produção

```bash
npm run build
# ou
yarn build
```

## 📋 Telas Criadas

### ✅ Telas Públicas
- [x] HomePage - Página inicial pública
- [x] SimulacaoPage - Simulação de planos

### ✅ Telas de Autenticação
- [x] LoginPage - Tela de login

### ✅ Telas Administrador
- [x] DashboardPage - Dashboard principal
- [x] ClientesListPage - Lista de clientes

### ⏳ Próximas Telas a Criar

#### Telas Públicas
- [ ] ChecklistOnboardingPage
- [ ] TreinamentosPublicPage
- [ ] ServicosPage

#### Telas de Autenticação
- [ ] RecuperarSenhaPage
- [ ] RedefinirSenhaPage
- [ ] VerificacaoDuasEtapasPage

#### Telas Administrador
- [ ] UsuariosListPage
- [ ] UsuarioFormPage
- [ ] ClienteFormPage
- [ ] ClienteDetalhesPage
- [ ] ProspectsListPage
- [ ] ProspectFormPage
- [ ] EmpresasListPage
- [ ] QuestionariosListPage
- [ ] QuestionarioFormPage
- [ ] PlanosListPage
- [ ] PlanoFormPage
- [ ] AuditoriaPage
- [ ] StatusCustomizadosPage

#### Telas Gestão
- [ ] GestaoDashboardPage
- [ ] NotificacoesListPage
- [ ] NotificacaoFormPage
- [ ] VideosListPage
- [ ] VideoFormPage
- [ ] ArtigosListPage
- [ ] ArtigoFormPage
- [ ] FAQsListPage
- [ ] FAQFormPage
- [ ] SlidesListPage
- [ ] SlideFormPage
- [ ] ComentariosGestaoPage

#### Telas Comercial
- [ ] ComercialDashboardPage
- [ ] SimulacoesListPage
- [ ] SimulacaoFormPage
- [ ] AtribuicaoLeadsPage

#### Telas Supervisor
- [ ] SupervisorDashboardPage
- [ ] OnboardingListPage
- [ ] OnboardingGestaoPage
- [ ] LinksUploadListPage
- [ ] LinkUploadFormPage
- [ ] AprovacaoDocumentosPage
- [ ] MarcosEntregaPage
- [ ] DepoimentosListPage
- [ ] DepoimentoFormPage

#### Telas CS
- [ ] CSDashboardPage
- [ ] RelacionamentoClientePage
- [ ] PesquisasSatisfacaoListPage
- [ ] PesquisaSatisfacaoFormPage

#### Telas Cliente
- [ ] ClienteDashboardPage
- [ ] ClienteOnboardingPage
- [ ] ClienteFechamentoDetalhesPage
- [ ] ClienteUploadPage
- [ ] ClienteTreinamentosPage
- [ ] ClienteVideoPage
- [ ] ClienteArtigoPage
- [ ] ClienteServicosPage
- [ ] ClienteNotificacoesPage
- [ ] ClienteSimulacaoPage
- [ ] ClienteHistoricoPage

## 🎯 Componentes Criados

- [x] Header - Cabeçalho com menu de usuário
- [x] Sidebar - Menu lateral
- [x] Layout base com Header e Sidebar

## 🔧 Próximos Passos

1. **Configurar Roteamento**
   - Instalar React Router
   - Configurar rotas para todas as telas

2. **Integração com API**
   - Configurar axios ou fetch
   - Criar serviços de API
   - Conectar telas com backend Directus

3. **Componentes Adicionais**
   - Modal
   - Toast/Notificações
   - Loading
   - Formulários reutilizáveis
   - Tabelas com paginação
   - Filtros avançados

4. **Gráficos**
   - Integrar biblioteca de gráficos (Chart.js, Recharts)
   - Criar componentes de gráficos reutilizáveis

5. **Validações**
   - Implementar validação de formulários
   - Mensagens de erro consistentes

6. **Responsividade**
   - Testar e ajustar todas as telas para mobile
   - Menu mobile funcional

7. **Acessibilidade**
   - Adicionar ARIA labels
   - Navegação por teclado
   - Contraste adequado

## 📝 Notas

- Os componentes estão usando React hooks (useState, useEffect)
- As telas estão preparadas para integração com API
- Os estilos seguem a paleta de cores definida
- A estrutura é escalável e organizada por módulos

## 🔗 Integração com Directus

Para integrar com o Directus, você precisará:

1. Configurar a URL base da API
2. Configurar autenticação (tokens)
3. Criar serviços para cada collection
4. Substituir dados simulados por chamadas reais à API

Exemplo de serviço:

```javascript
// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_DIRECTUS_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const clientesService = {
  listar: (filtros) => api.get('/items/clientes', { params: filtros }),
  obter: (id) => api.get(`/items/clientes/${id}`),
  criar: (data) => api.post('/items/clientes', data),
  atualizar: (id, data) => api.patch(`/items/clientes/${id}`, data),
  deletar: (id) => api.delete(`/items/clientes/${id}`)
};
```

## 📚 Recursos Úteis

- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Directus API Documentation](https://docs.directus.io/reference/introduction/)
- [CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)

---

**Status:** Em desenvolvimento  
**Última atualização:** 2025-01-27

