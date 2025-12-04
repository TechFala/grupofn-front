import axios from 'axios';

// Configuração base da API Directus
const DIRECTUS_URL = import.meta.env.VITE_DIRECTUS_URL || 'http://135.181.144.117:8055';
const DIRECTUS_TOKEN = import.meta.env.VITE_DIRECTUS_TOKEN || null;

// Debug: mostrar qual URL está sendo usada
console.log('🔗 Directus URL configurada:', DIRECTUS_URL);
console.log('📋 VITE_DIRECTUS_URL do .env:', import.meta.env.VITE_DIRECTUS_URL);
if (DIRECTUS_TOKEN) {
  console.log('🔑 Token admin configurado no .env');
}

// Cliente axios configurado
const api = axios.create({
  baseURL: `${DIRECTUS_URL}/`,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 segundos de timeout
});

// Interceptor para adicionar token de autenticação
api.interceptors.request.use(
  (config) => {
    // Prioridade: 1. Token do localStorage (usuário logado), 2. Token do .env (admin), 3. Sem token
    const token = localStorage.getItem('directus_token') || DIRECTUS_TOKEN;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.warn('⚠️ Nenhum token de autenticação encontrado. Adicione VITE_DIRECTUS_TOKEN no .env');
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Tratar erro de conexão
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      console.error('❌ Erro de conexão com Directus:', DIRECTUS_URL);
      console.error('💡 Verifique:');
      console.error('   1. O Directus está rodando?');
      console.error('   2. A URL está correta? (configure VITE_DIRECTUS_URL no .env.local)');
      console.error('   3. Há problemas de CORS?');
      console.error('   📖 Veja CONFIGURAR_DIRECTUS.md para mais detalhes');
    }
    
    if (error.response?.status === 401) {
      // Token expirado ou inválido
      // Não redirecionar automaticamente - deixar o AuthContext tratar
      // Apenas remover o token se não for uma requisição de autenticação
      if (!error.config?.url?.includes('/auth/') && !error.config?.url?.includes('/users/me')) {
        localStorage.removeItem('directus_token');
        localStorage.removeItem('directus_refresh_token');
        // Não redirecionar aqui - o ProtectedRoute vai tratar
      }
    }
    return Promise.reject(error);
  }
);

// Serviços por coleção
export const usuariosService = {
  listar: (params) => api.get('/items/usuarios', { params }),
  obter: (id) => api.get(`/items/usuarios/${id}`),
  criar: (data) => api.post('/items/usuarios', data),
  atualizar: (id, data) => api.patch(`/items/usuarios/${id}`, data),
  deletar: (id) => api.delete(`/items/usuarios/${id}`)
};

export const clientesService = {
  listar: (params) => api.get('/items/clientes', { params }),
  obter: (id) => api.get(`/items/clientes/${id}`),
  criar: (data) => api.post('/items/clientes', data),
  atualizar: (id, data) => api.patch(`/items/clientes/${id}`, data),
  deletar: (id) => api.delete(`/items/clientes/${id}`)
};

export const prospectsService = {
  listar: (params) => api.get('/items/prospects', { params }),
  obter: (id) => api.get(`/items/prospects/${id}`),
  criar: (data) => api.post('/items/prospects', data),
  atualizar: (id, data) => api.patch(`/items/prospects/${id}`, data),
  deletar: (id) => api.delete(`/items/prospects/${id}`)
};

export const empresasService = {
  listar: (params) => api.get('/items/empresas', { params }),
  obter: (id) => api.get(`/items/empresas/${id}`),
  atualizar: (id, data) => api.patch(`/items/empresas/${id}`, data),
  marcarExcecao: (ids) => api.patch('/items/empresas', { keys: ids, data: { excecao_simulacao: true } })
};

export const questionariosService = {
  listar: (params) => api.get('/items/questionarios', { params }),
  obter: (id) => api.get(`/items/questionarios/${id}`),
  criar: (data) => api.post('/items/questionarios', data),
  atualizar: (id, data) => api.patch(`/items/questionarios/${id}`, data),
  deletar: (id) => api.delete(`/items/questionarios/${id}`)
};

export const perguntasService = {
  listar: (params) => {
    const queryParams = new URLSearchParams();
    if (params?.filter) queryParams.append('filter', JSON.stringify(params.filter));
    if (params?.fields) queryParams.append('fields', Array.isArray(params.fields) ? params.fields.join(',') : params.fields);
    if (params?.sort) queryParams.append('sort', Array.isArray(params.sort) ? params.sort.join(',') : params.sort);
    if (params?.limit) queryParams.append('limit', params.limit);
    if (params?.offset) queryParams.append('offset', params.offset);
    return api.get(`/items/perguntas?${queryParams.toString()}`);
  },
  obter: (id) => api.get(`/items/perguntas/${id}`),
  criar: (data) => api.post('/items/perguntas', data),
  atualizar: (id, data) => api.patch(`/items/perguntas/${id}`, data),
  deletar: (id) => api.delete(`/items/perguntas/${id}`)
};

export const opcoesRespostaService = {
  listar: (params) => {
    const queryParams = new URLSearchParams();
    if (params?.filter) queryParams.append('filter', JSON.stringify(params.filter));
    if (params?.fields) queryParams.append('fields', Array.isArray(params.fields) ? params.fields.join(',') : params.fields);
    if (params?.sort) queryParams.append('sort', Array.isArray(params.sort) ? params.sort.join(',') : params.sort);
    if (params?.limit) queryParams.append('limit', params.limit);
    if (params?.offset) queryParams.append('offset', params.offset);
    return api.get(`/items/opcoes_resposta?${queryParams.toString()}`);
  },
  obter: (id) => api.get(`/items/opcoes_resposta/${id}`),
  criar: (data) => api.post('/items/opcoes_resposta', data),
  atualizar: (id, data) => api.patch(`/items/opcoes_resposta/${id}`, data),
  deletar: (id) => api.delete(`/items/opcoes_resposta/${id}`)
};

export const planosService = {
  listar: (params) => api.get('/items/planos', { params }),
  obter: (id) => api.get(`/items/planos/${id}`),
  criar: (data) => api.post('/items/planos', data),
  atualizar: (id, data) => api.patch(`/items/planos/${id}`, data),
  deletar: (id) => api.delete(`/items/planos/${id}`)
};

export const simulacoesService = {
  listar: (params) => api.get('/items/simulacoes', { params }),
  obter: (id) => api.get(`/items/simulacoes/${id}`),
  criar: (data) => api.post('/items/simulacoes', data),
  atualizar: (id, data) => api.patch(`/items/simulacoes/${id}`, data)
};

export const notificacoesService = {
  listar: (params) => api.get('/items/notificacoes', { params }),
  obter: (id) => api.get(`/items/notificacoes/${id}`),
  criar: (data) => api.post('/items/notificacoes', data),
  atualizar: (id, data) => api.patch(`/items/notificacoes/${id}`, data),
  enviar: (id) => api.post(`/items/notificacoes/${id}/enviar`)
};

export const videosService = {
  listar: (params) => api.get('/items/videos', { params }),
  obter: (id) => api.get(`/items/videos/${id}`),
  criar: (data) => api.post('/items/videos', data),
  atualizar: (id, data) => api.patch(`/items/videos/${id}`, data),
  deletar: (id) => api.delete(`/items/videos/${id}`)
};

export const artigosService = {
  listar: (params) => api.get('/items/artigos', { params }),
  obter: (id) => api.get(`/items/artigos/${id}`),
  criar: (data) => api.post('/items/artigos', data),
  atualizar: (id, data) => api.patch(`/items/artigos/${id}`, data),
  deletar: (id) => api.delete(`/items/artigos/${id}`)
};

export const faqsService = {
  listar: (params) => api.get('/items/perguntas_frequentes', { params }),
  obter: (id) => api.get(`/items/perguntas_frequentes/${id}`),
  criar: (data) => api.post('/items/perguntas_frequentes', data),
  atualizar: (id, data) => api.patch(`/items/perguntas_frequentes/${id}`, data),
  deletar: (id) => api.delete(`/items/perguntas_frequentes/${id}`)
};

export const slidesService = {
  listar: (params) => api.get('/items/slides', { params }),
  obter: (id) => api.get(`/items/slides/${id}`),
  criar: (data) => api.post('/items/slides', data),
  atualizar: (id, data) => api.patch(`/items/slides/${id}`, data),
  deletar: (id) => api.delete(`/items/slides/${id}`)
};

export const onboardingService = {
  listar: (params) => api.get('/items/onboarding', { params }),
  obter: (id) => api.get(`/items/onboarding/${id}`),
  atualizar: (id, data) => api.patch(`/items/onboarding/${id}`, data),
  criarFechamento: (data) => api.post('/items/etapas_onboarding', data)
};

export const linksUploadService = {
  listar: (params) => api.get('/items/links_upload', { params }),
  obter: (id) => api.get(`/items/links_upload/${id}`),
  criar: (data) => api.post('/items/links_upload', data),
  atualizar: (id, data) => api.patch(`/items/links_upload/${id}`, data)
};

export const documentosService = {
  listar: (params) => api.get('/items/documentos', { params }),
  obter: (id) => api.get(`/items/documentos/${id}`),
  aprovar: (id) => api.patch(`/items/documentos/${id}`, { status: 'aprovado' }),
  reprovar: (id, motivo) => api.patch(`/items/documentos/${id}`, { status: 'reprovado', motivo_reprovacao: motivo })
};

export const pesquisasService = {
  listar: (params) => api.get('/items/pesquisas_satisfacao', { params }),
  obter: (id) => api.get(`/items/pesquisas_satisfacao/${id}`),
  criar: (data) => api.post('/items/pesquisas_satisfacao', data),
  enviar: (id, destinatarios) => api.post(`/items/pesquisas_satisfacao/${id}/enviar`, { destinatarios }),
  obterRespostas: (id) => api.get(`/items/pesquisas_satisfacao/${id}/respostas`)
};

export const bannersService = {
  listar: (params) => api.get('/items/banners', { params }),
  obter: (id) => api.get(`/items/banners/${id}`),
  criar: (data) => api.post('/items/banners', data),
  atualizar: (id, data) => api.patch(`/items/banners/${id}`, data),
  deletar: (id) => api.delete(`/items/banners/${id}`)
};

export const configuracoesService = {
  obter: () => api.get('/items/configuracoes_globais/1'),
  atualizar: (data) => api.patch('/items/configuracoes_globais/1', data)
};

export const servicosService = {
  listar: (params) => api.get('/items/servicos', { params }),
  obter: (id) => api.get(`/items/servicos/${id}`),
  criar: (data) => api.post('/items/servicos', data),
  atualizar: (id, data) => api.patch(`/items/servicos/${id}`, data),
  deletar: (id) => api.delete(`/items/servicos/${id}`)
};

export const depoimentosService = {
  listar: (params) => api.get('/items/depoimentos', { params }),
  obter: (id) => api.get(`/items/depoimentos/${id}`),
  criar: (data) => api.post('/items/depoimentos', data),
  atualizar: (id, data) => api.patch(`/items/depoimentos/${id}`, data),
  deletar: (id) => api.delete(`/items/depoimentos/${id}`)
};

export const sobreNosService = {
  obter: () => api.get('/items/sobre_nos/1'),
  atualizar: (data) => api.patch('/items/sobre_nos/1', data)
};

export const auditoriaService = {
  listar: (params) => api.get('/items/auditoria_planos', { params }),
  obter: (id) => api.get(`/items/auditoria_planos/${id}`)
};

export const statusCustomizadosService = {
  listar: (params) => api.get('/items/status_customizados', { params }),
  obter: (id) => api.get(`/items/status_customizados/${id}`),
  criar: (data) => api.post('/items/status_customizados', data),
  atualizar: (id, data) => api.patch(`/items/status_customizados/${id}`, data),
  deletar: (id) => api.delete(`/items/status_customizados/${id}`)
};

export const comentariosService = {
  listar: (params) => api.get('/items/comentarios_videos', { params }),
  obter: (id) => api.get(`/items/comentarios_videos/${id}`),
  criar: (data) => api.post('/items/comentarios_videos', data),
  atualizar: (id, data) => api.patch(`/items/comentarios_videos/${id}`, data),
  deletar: (id) => api.delete(`/items/comentarios_videos/${id}`)
};

// Autenticação
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  refresh: (refreshToken) => api.post('/auth/refresh', { refresh_token: refreshToken }),
  me: () => api.get('/users/me', { 
    params: { 
      fields: ['id', 'first_name', 'last_name', 'email', 'role.id', 'role.name', 'role.admin_access'] 
    } 
  })
};

export default api;


