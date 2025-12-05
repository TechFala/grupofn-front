# 🚀 Como Rodar o Projeto Frontend

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn instalado
- Directus rodando (opcional para desenvolvimento)

## 🔧 Instalação

### 1. Instalar Dependências

```bash
cd frontend
npm install
```

### 2. Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o `.env` com suas configurações:

```env
REACT_APP_DIRECTUS_URL=http://localhost:8055
REACT_APP_API_URL=http://localhost:8055
REACT_APP_ENV=development
```

## ▶️ Executar o Projeto

### Modo Desenvolvimento

```bash
npm run dev
```

O projeto estará disponível em: **http://localhost:3000**

### Build para Produção

```bash
npm run build
```

Os arquivos compilados estarão em `frontend/dist/`

### Preview do Build

```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/     # Componentes reutilizáveis
│   ├── pages/          # Telas/Páginas
│   ├── services/       # Serviços de API (a criar)
│   ├── styles/         # Estilos globais
│   └── App.jsx         # Componente principal
├── package.json
├── vite.config.js
└── .env
```

## 🔗 Integração com Directus

O projeto está preparado para integração com Directus, mas ainda não está conectado.

Para conectar:

1. Certifique-se que o Directus está rodando
2. Configure a URL no `.env`
3. Implemente os serviços de API em `src/services/`
4. Substitua dados simulados por chamadas reais

## ⚠️ Problemas Comuns

### Porta 3000 já em uso

Altere a porta no `vite.config.js`:

```javascript
server: {
  port: 3001  // ou outra porta disponível
}
```

### Erro de módulos não encontrados

```bash
rm -rf node_modules package-lock.json
npm install
```

### Erro de CORS

Configure o Directus para aceitar requisições do frontend:

```javascript
// No Directus
CORS_ENABLED=true
CORS_ORIGIN=http://localhost:3000
```

## 📚 Comandos Úteis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria build de produção
npm run preview  # Preview do build
npm run lint     # Verifica código (quando configurado)
```

## 🎯 Próximos Passos

1. ✅ Projeto configurado
2. ⏳ Implementar serviços de API
3. ⏳ Conectar telas com Directus
4. ⏳ Testar funcionalidades

---

**Dúvidas?** Consulte a documentação do projeto ou entre em contato com a equipe.



