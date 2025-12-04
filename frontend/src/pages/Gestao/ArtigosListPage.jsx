import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { artigosService } from '../../services/api';
import './ArtigosListPage.css';

const ArtigosListPage = () => {
  const navigate = useNavigate();
  const [artigos, setArtigos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: '',
    exclusivoCliente: '',
    categoria: ''
  });

  useEffect(() => {
    const fetchArtigos = async () => {
      setLoading(true);
      try {
        const params = {
          fields: ['*', 'criado_por.*'],
          sort: ['-data_criacao', 'titulo']
        };

        // Adicionar filtros
        const filterConditions = [];
        if (filtros.busca) {
          filterConditions.push({
            _or: [
              { titulo: { _icontains: filtros.busca } },
              { conteudo: { _icontains: filtros.busca } }
            ]
          });
        }
        if (filtros.status) {
          filterConditions.push({ status: { _eq: filtros.status } });
        }
        if (filtros.exclusivoCliente) {
          filterConditions.push({ exclusivo_cliente: { _eq: filtros.exclusivoCliente === 'true' } });
        }
        if (filtros.categoria) {
          filterConditions.push({ categoria: { _eq: filtros.categoria } });
        }

        if (filterConditions.length > 0) {
          params.filter = filterConditions.length === 1 
            ? filterConditions[0] 
            : { _and: filterConditions };
        }

        const response = await artigosService.listar(params);
        const data = response.data.data || [];
        setArtigos(data);
      } catch (error) {
        console.error('Erro ao carregar artigos:', error);
        setArtigos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchArtigos();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExcluir = async (id) => {
    if (!window.confirm('Deseja realmente excluir este artigo?')) {
      return;
    }

    try {
      await artigosService.deletar(id);
      setArtigos(prev => prev.filter(a => a.id !== id));
    } catch (error) {
      console.error('Erro ao excluir artigo:', error);
      alert('Erro ao excluir artigo. Tente novamente.');
    }
  };

  return (
    <div className="artigos-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestão de Artigos</h1>
          <p className="page-subtitle">
            Gerencie os artigos e conteúdos da plataforma
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/gestao/artigos/novo')}
        >
          + Novo Artigo
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por título..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.categoria}
              onChange={(e) => handleFiltroChange('categoria', e.target.value)}
            >
              <option value="">Todas as categorias</option>
              <option value="Contábil">Contábil</option>
              <option value="Fiscal">Fiscal</option>
              <option value="Gestão">Gestão</option>
              <option value="Legalização">Legalização</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.exclusivoCliente}
              onChange={(e) => handleFiltroChange('exclusivoCliente', e.target.value)}
            >
              <option value="">Todos os artigos</option>
              <option value="true">Exclusivo Cliente</option>
              <option value="false">Público</option>
            </select>
          </div>
        </div>
      </div>

      <div className="artigos-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando artigos...</p>
          </div>
        ) : artigos.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum artigo encontrado</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/gestao/artigos/novo')}
            >
              Criar Primeiro Artigo
            </button>
          </div>
        ) : (
          <div className="artigos-table">
            <table>
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Categoria</th>
                  <th>Visualizações</th>
                  <th>Exclusivo Cliente</th>
                  <th>Data Criação</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {artigos.map((artigo) => (
                  <tr key={artigo.id}>
                    <td>
                      <strong>{artigo.titulo}</strong>
                    </td>
                    <td>
                      {artigo.categoria && (
                        <span className="badge badge-info">{artigo.categoria}</span>
                      )}
                    </td>
                    <td>
                      <span className="visualizacoes-count">{artigo.visualizacoes || 0} visualizações</span>
                    </td>
                    <td>
                      {artigo.exclusivo_cliente ? (
                        <span className="badge badge-success badge-sm">Sim</span>
                      ) : (
                        <span className="badge badge-secondary badge-sm">Não</span>
                      )}
                    </td>
                    <td>
                      {artigo.data_criacao 
                        ? new Date(artigo.data_criacao).toLocaleDateString('pt-BR')
                        : '-'}
                    </td>
                    <td>
                      <span className={`badge badge-${artigo.status === 'ativo' ? 'success' : 'warning'}`}>
                        {artigo.status === 'ativo' ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/gestao/artigos/${artigo.id}`)}
                          title="Editar"
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-error btn-sm"
                          onClick={() => handleExcluir(artigo.id)}
                          title="Excluir"
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArtigosListPage;
