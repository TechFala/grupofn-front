import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { auditoriaService, planosService, usuariosService } from '../../services/api';
import './AuditoriaDetalhesPage.css';

const AuditoriaDetalhesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [alteracoes, setAlteracoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    dataInicio: '',
    dataFim: '',
    usuario: ''
  });

  useEffect(() => {
    const fetchAlteracoes = async () => {
      setLoading(true);
      try {
        const filter = { plano_id: { _eq: parseInt(id) } };
        if (filtros.dataInicio || filtros.dataFim) {
          filter.data_alteracao = {};
          if (filtros.dataInicio) {
            filter.data_alteracao._gte = `${filtros.dataInicio}T00:00:00`;
          }
          if (filtros.dataFim) {
            filter.data_alteracao._lte = `${filtros.dataFim}T23:59:59`;
          }
        }
        if (filtros.usuario) {
          filter.usuario_id = { _eq: parseInt(filtros.usuario) };
        }
        
        const response = await auditoriaService.listar({
          fields: ['id', 'usuario_id', 'campo_alterado', 'valor_anterior', 'valor_novo', 'data_alteracao'],
          filter,
          sort: ['-data_alteracao']
        });
        
        const alteracoesData = response.data.data || [];
        
        // Enriquecer com dados de usuários e plano
        const alteracoesCompletas = await Promise.all(
          alteracoesData.map(async (alt) => {
            try {
              const usuarioResponse = await usuariosService.obter(alt.usuario_id);
              const planoResponse = await planosService.obter(parseInt(id));
              return {
                ...alt,
                usuario: `${usuarioResponse.data.data.first_name || ''} ${usuarioResponse.data.data.last_name || ''}`.trim() || usuarioResponse.data.data.email,
                data: alt.data_alteracao,
                campo: alt.campo_alterado,
                valorAnterior: alt.valor_anterior,
                valorNovo: alt.valor_novo,
                plano: planoResponse.data.data.nome || 'N/A'
              };
            } catch (error) {
              return {
                ...alt,
                usuario: 'N/A',
                data: alt.data_alteracao,
                campo: alt.campo_alterado,
                valorAnterior: alt.valor_anterior,
                valorNovo: alt.valor_novo,
                plano: 'N/A'
              };
            }
          })
        );
        
        setAlteracoes(alteracoesCompletas);
      } catch (error) {
        console.error('Erro ao carregar alterações:', error);
        setAlteracoes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAlteracoes();
  }, [id, filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExportar = () => {
    // Exportar relatório em PDF/Excel
    alert('Exportando relatório...');
  };

  return (
    <div className="auditoria-detalhes-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/admin/auditoria')}
            >
              Auditoria
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Detalhes do Plano</span>
          </div>
          <h1 className="page-title">Auditoria de Alterações</h1>
          <p className="page-subtitle">
            Histórico completo de alterações realizadas no plano
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={handleExportar}
        >
          Exportar Relatório
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <label className="label">Data Início</label>
            <input
              type="date"
              className="input"
              value={filtros.dataInicio}
              onChange={(e) => handleFiltroChange('dataInicio', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Data Fim</label>
            <input
              type="date"
              className="input"
              value={filtros.dataFim}
              onChange={(e) => handleFiltroChange('dataFim', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Usuário</label>
            <select
              className="input"
              value={filtros.usuario}
              onChange={(e) => handleFiltroChange('usuario', e.target.value)}
            >
              <option value="">Todos os usuários</option>
              <option value="João Silva">João Silva</option>
              <option value="Maria Santos">Maria Santos</option>
            </select>
          </div>
        </div>
      </div>

      <div className="alteracoes-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando alterações...</p>
          </div>
        ) : alteracoes.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma alteração encontrada no período selecionado</p>
          </div>
        ) : (
          <div className="alteracoes-table">
            <table>
              <thead>
                <tr>
                  <th>Data/Hora</th>
                  <th>Usuário</th>
                  <th>Plano</th>
                  <th>Campo Editado</th>
                  <th>Valor Anterior</th>
                  <th>Valor Novo</th>
                </tr>
              </thead>
              <tbody>
                {alteracoes.map((alteracao) => (
                  <tr key={alteracao.id}>
                    <td>
                      {new Date(alteracao.data).toLocaleString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td>{alteracao.usuario}</td>
                    <td>{alteracao.plano}</td>
                    <td>
                      <span className="badge badge-info">{alteracao.campo}</span>
                    </td>
                    <td>
                      <span className="valor-anterior">{alteracao.valorAnterior}</span>
                    </td>
                    <td>
                      <span className="valor-novo">{alteracao.valorNovo}</span>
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

export default AuditoriaDetalhesPage;


