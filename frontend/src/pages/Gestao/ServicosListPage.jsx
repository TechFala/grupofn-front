import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicosService } from '../../services/api';
import './ServicosListPage.css';

const ServicosListPage = () => {
  const navigate = useNavigate();
  const [servicos, setServicos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: '',
    destaque: ''
  });

  useEffect(() => {
    fetchServicos();
  }, [filtros]);

  const fetchServicos = async () => {
    setLoading(true);
    try {
      const params = {
        sort: ['ordem'],
        limit: 100
      };

      if (filtros.busca) {
        params.search = filtros.busca;
      }

      if (filtros.status) {
        params.filter = { ...params.filter, status: { _eq: filtros.status } };
      }

      if (filtros.destaque !== '') {
        params.filter = { 
          ...params.filter, 
          destaque: { _eq: filtros.destaque === 'true' } 
        };
      }

      const res = await servicosService.listar(params);
      setServicos(res.data.data || []);
    } catch (error) {
      console.error('Erro ao carregar serviços:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExcluir = async (id) => {
    if (window.confirm('Deseja realmente excluir este serviço?')) {
      try {
        await servicosService.deletar(id);
        fetchServicos();
      } catch (error) {
        console.error('Erro ao excluir serviço:', error);
        alert('Erro ao excluir serviço.');
      }
    }
  };

  return (
    <div className="servicos-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestão de Serviços</h1>
          <p className="page-subtitle">
            Gerencie os serviços oferecidos pelo Grupo FN
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/gestao/servicos/novo')}
        >
          + Novo Serviço
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por nome..."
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
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.destaque}
              onChange={(e) => handleFiltroChange('destaque', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="true">Em destaque</option>
              <option value="false">Não destacados</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando serviços...</p>
        </div>
      ) : (
        <div className="table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>URL</th>
                <th>Ordem</th>
                <th>Destaque</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {servicos.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">
                    Nenhum serviço encontrado
                  </td>
                </tr>
              ) : (
                servicos.map(servico => (
                  <tr key={servico.id}>
                    <td>
                      <strong>{servico.nome}</strong>
                      {servico.descricao && (
                        <p className="table-subtitle">{servico.descricao.substring(0, 60)}...</p>
                      )}
                    </td>
                    <td>{servico.url || '-'}</td>
                    <td>{servico.ordem || '-'}</td>
                    <td>
                      <span className={`badge ${servico.destaque ? 'badge-success' : 'badge-ghost'}`}>
                        {servico.destaque ? 'Sim' : 'Não'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${servico.status === 'ativo' ? 'badge-success' : 'badge-error'}`}>
                        {servico.status || 'ativo'}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn-icon"
                          onClick={() => navigate(`/gestao/servicos/${servico.id}`)}
                          title="Editar"
                        >
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M11.333 2.00001C11.5084 1.82445 11.7163 1.68507 11.9447 1.59133C12.1731 1.49759 12.4173 1.45142 12.6637 1.45142C12.9101 1.45142 13.1543 1.49759 13.3827 1.59133C13.6111 1.68507 13.819 1.82445 13.9944 2.00001C14.1699 2.17557 14.3093 2.38347 14.4031 2.61187C14.4968 2.84027 14.543 3.08448 14.543 3.3309C14.543 3.57732 14.4968 3.82153 14.4031 4.04993C14.3093 4.27833 14.1699 4.48623 13.9944 4.66179L5.32768 13.3285L1.33334 14.6667L2.67156 10.6723L11.333 2.00001Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                        <button
                          className="btn-icon btn-icon-danger"
                          onClick={() => handleExcluir(servico.id)}
                          title="Excluir"
                        >
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M2 4H14M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2761 14.2761C12.0261 14.5262 11.687 14.6667 11.3333 14.6667H4.66667C4.31305 14.6667 3.97391 14.5262 3.72386 14.2761C3.47381 14.0261 3.33334 13.687 3.33334 13.3333V4M5.33334 4V2.66667C5.33334 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33334 6.66667 1.33334H9.33334C9.68696 1.33334 10.0261 1.47381 10.2761 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ServicosListPage;

