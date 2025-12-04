// Configuração dos menus por perfil
// Cada perfil tem seu próprio menu com grupos e itens

export const menuItemsAdmin = [
  {
    group: 'Principal',
    items: [
      { path: '/admin/dashboard', label: 'Dashboard', icon: '' },
    ]
  },
  {
    group: 'Gestão',
    items: [
      { path: '/admin/usuarios', label: 'Usuários', icon: '' },
      { path: '/admin/clientes', label: 'Clientes', icon: '' },
      { path: '/admin/prospects', label: 'Prospects', icon: '' },
      { path: '/admin/empresas', label: 'Empresas', icon: '' },
    ]
  },
  {
    group: 'Configurações',
    items: [
      { path: '/admin/questionarios', label: 'Questionários', icon: '' },
      { path: '/admin/planos', label: 'Planos', icon: '' },
      { path: '/admin/auditoria', label: 'Auditoria', icon: '' },
    ]
  }
];

export const menuItemsGestao = [
  {
    group: 'Principal',
    items: [
      { path: '/gestao/dashboard', label: 'Dashboard', icon: '' },
    ]
  },
  {
    group: 'Gestão',
    items: [
      { path: '/gestao/prospects', label: 'Prospects', icon: '' },
      { path: '/gestao/clientes', label: 'Clientes', icon: '' },
      { path: '/gestao/empresas', label: 'Empresas', icon: '' },
      { path: '/gestao/planos', label: 'Planos', icon: '' },
    ]
  },
  {
    group: 'Conteúdo',
    items: [
      { path: '/gestao/notificacoes', label: 'Notificações', icon: '' },
      { path: '/gestao/videos', label: 'Vídeos', icon: '' },
      { path: '/gestao/artigos', label: 'Artigos', icon: '' },
      { path: '/gestao/faqs', label: 'FAQs', icon: '' },
      { path: '/gestao/slides', label: 'Slides/Posters', icon: '' },
      { path: '/gestao/comentarios', label: 'Comentários', icon: '' },
    ]
  }
];

export const menuItemsComercial = [
  {
    group: 'Principal',
    items: [
      { path: '/comercial/dashboard', label: 'Dashboard', icon: '' },
    ]
  },
  {
    group: 'Gestão',
    items: [
      { path: '/comercial/prospects', label: 'Prospects', icon: '' },
      { path: '/comercial/clientes', label: 'Clientes', icon: '' },
      { path: '/comercial/simulacoes', label: 'Simulações', icon: '' },
      { path: '/comercial/atribuicao-leads', label: 'Atribuição de Leads', icon: '' },
    ]
  }
];

export const menuItemsSupervisor = [
  {
    group: 'Principal',
    items: [
      { path: '/supervisor/dashboard', label: 'Dashboard', icon: '' },
    ]
  },
  {
    group: 'Onboarding',
    items: [
      { path: '/supervisor/onboarding', label: 'Lista de Onboarding', icon: '' },
      { path: '/supervisor/links-upload', label: 'Links de Upload', icon: '' },
      { path: '/supervisor/aprovacao-documentos', label: 'Aprovação de Documentos', icon: '' },
      { path: '/supervisor/marcos-entrega', label: 'Marcos de Entrega', icon: '' },
      { path: '/supervisor/atribuir-cs', label: 'Atribuir CS', icon: '' },
    ]
  },
  {
    group: 'Conteúdo',
    items: [
      { path: '/supervisor/depoimentos', label: 'Depoimentos', icon: '' },
      { path: '/supervisor/servicos-destaque', label: 'Serviços em Destaque', icon: '' },
    ]
  }
];

export const menuItemsCS = [
  {
    group: 'Principal',
    items: [
      { path: '/cs/dashboard', label: 'Dashboard', icon: '' },
    ]
  },
  {
    group: 'Gestão',
    items: [
      { path: '/cs/empresas', label: 'Empresas', icon: '' },
      { path: '/cs/pesquisas', label: 'Pesquisas de Satisfação', icon: '' },
    ]
  }
];

export const menuItemsCliente = [
  {
    group: 'Principal',
    items: [
      { path: '/cliente/dashboard', label: 'Dashboard', icon: '' },
    ]
  },
  {
    group: 'Onboarding',
    items: [
      { path: '/cliente/onboarding', label: 'Onboarding', icon: '' },
      { path: '/cliente/upload-documentos', label: 'Upload de Documentos', icon: '' },
      { path: '/cliente/historico', label: 'Histórico', icon: '' },
    ]
  },
  {
    group: 'Conteúdo',
    items: [
      { path: '/cliente/treinamentos', label: 'Treinamentos', icon: '' },
      { path: '/cliente/servicos', label: 'Nossos Serviços', icon: '' },
      { path: '/cliente/notificacoes', label: 'Notificações', icon: '' },
    ]
  },
  {
    group: 'Suporte',
    items: [
      { path: '/cliente/contato-cs', label: 'Contato CS', icon: '' },
      { path: '/cliente/acesso-sistemas', label: 'Acesso a Sistemas', icon: '' },
    ]
  }
];

// Menu compartilhado (aparece em todos os perfis autenticados)
export const menuItemsShared = [
  {
    group: 'Conta',
    items: [
      { path: '/perfil', label: 'Meu Perfil', icon: '' },
      { path: '/configuracoes', label: 'Configurações', icon: '' },
      { path: '/busca', label: 'Busca Global', icon: '' },
    ]
  }
];

// Função helper para obter menu baseado no perfil
export const getMenuByProfile = (profile) => {
  const menus = {
    'Admin': menuItemsAdmin,
    'Gestão': menuItemsGestao,
    'Comercial': menuItemsComercial,
    'Supervisor': menuItemsSupervisor,
    'CS': menuItemsCS,
    'Cliente': menuItemsCliente,
  };
  
  return menus[profile] || [];
};


