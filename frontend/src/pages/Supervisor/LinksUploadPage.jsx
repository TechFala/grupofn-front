import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LinksUploadPage.css';

const LinksUploadPage = () => {
  const navigate = useNavigate();
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: ''
  });

  useEffect(() => {
    const fetchLinks = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLinks([
        {
          id: 1,
          nomeCliente: 'Maria Santos',
          razaoSocial: 'Empresa Exemplo 1',
          cnpj: '12.345.678/0001-90',
          email: 'maria@empresa.com',
          ultimoLink: 'https://plataforma.gruponf.com/upload/link-abc123',
          status: 'ativo',
          dataExpiracao: '2025-02-28',
          documentos: ['Balanço Patrimonial', 'DRE']
        }
      ]);
      
      setLoading(false);
    };

    fetchLinks();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCopiarLink = (link) => {
    navigator.clipboard.writeText(link);
    alert('Link copiado para a área de transferência!');
  };

  const handleCriarLink = () => {
    navigate('/supervisor/links/novo');
  };

  const handleEditarLink = (linkId) => {
    navigate(`/supervisor/links/${linkId}/editar`);
  };

  const handleVerStatus = (linkId) => {
    navigate(`/supervisor/links/${linkId}/status`);
  };

  return (
    <div className="links-upload-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Links de Upload de Documentos</h1>
          <p className="page-subtitle">
            Gerencie os links para envio de documentos pelos clientes
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleCriarLink}>
          + Criar Novo Link
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por cliente, razão social, CNPJ..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="ativo">Ativos</option>
              <option value="inativo">Inativos</option>
              <option value="expirado">Expirados</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando links...</p>
          </div>
        ) : links.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum link encontrado</p>
            <button className="btn btn-primary" onClick={handleCriarLink}>
              Criar primeiro link
            </button>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {links.length} link(s) encontrado(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Razão Social</th>
                    <th>CNPJ</th>
                    <th>E-mail</th>
                    <th>Último Link</th>
                    <th>Status</th>
                    <th>Documentos</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {links.map((link) => (
                    <tr key={link.id}>
                      <td>{link.nomeCliente}</td>
                      <td>{link.razaoSocial}</td>
                      <td>{link.cnpj}</td>
                      <td>{link.email}</td>
                      <td>
                        <div className="link-cell">
                          <code className="link-code">{link.ultimoLink}</code>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleCopiarLink(link.ultimoLink)}
                            title="Copiar link"
                          >
                            📋
                          </button>
                        </div>
                      </td>
                      <td>
                        <span className={`badge badge-${link.status}`}>
                          {link.status === 'ativo' ? 'Ativo' : 
                           link.status === 'inativo' ? 'Inativo' : 'Expirado'}
                        </span>
                        {link.status === 'ativo' && (
                          <p className="link-expiracao">
                            Expira em {new Date(link.dataExpiracao).toLocaleDateString('pt-BR')}
                          </p>
                        )}
                      </td>
                      <td>
                        <div className="documentos-badges">
                          {link.documentos.map((doc, idx) => (
                            <span key={idx} className="badge badge-info badge-sm">
                              {doc}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleVerStatus(link.id)}
                            title="Ver status de upload"
                          >
                            📊
                          </button>
                          {link.status === 'ativo' && (
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={() => handleEditarLink(link.id)}
                              title="Editar link"
                            >
                              ✏️
                            </button>
                          )}
                          {link.status === 'inativo' && (
                            <span className="text-muted" title="Links inativos não podem ser editados">
                              🔒
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LinksUploadPage;


