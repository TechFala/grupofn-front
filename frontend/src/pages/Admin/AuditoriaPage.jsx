import React, { useState, useEffect } from 'react';
import { auditoriaService, planosService, usuariosService } from '../../services/api';
import './AuditoriaPage.css';

const AuditoriaPage = () => {
  const [auditorias, setAuditorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    dataInicio: '',
    dataFim: '',
    usuario: '',
    plano: ''
  });

  useEffect(() => {
    const fetchAuditorias = async () => {
      setLoading(true);
      try {
        const filter = {};
        if (filtros.dataInicio || filtros.dataFim) {
          filter.data_alteracao = {};
          if (filtros.dataInicio) {
            filter.data_alteracao._gte = `${filtros.dataInicio}T00:00:00`;
          }
          if (filtros.dataFim) {
            filter.data_alteracao._lte = `${filtros.dataFim}T23:59:59`;
          }
        }
        if (filtros.plano) {
          filter.plano_id = { _eq: parseInt(filtros.plano) };
        }
        if (filtros.usuario) {
          filter.usuario_id = { _eq: parseInt(filtros.usuario) };
        }
        
        const response = await auditoriaService.listar({
          fields: ['id', 'plano_id', 'usuario_id', 'campo_alterado', 'valor_anterior', 'valor_novo', 'data_alteracao'],
          filter: Object.keys(filter).length > 0 ? filter : undefined,
          sort: ['-data_alteracao']
        });
        
        const auditoriasData = response.data.data || [];
        
        // Enriquecer com dados de planos e usuários
        const auditoriasCompletas = await Promise.all(
          auditoriasData.map(async (aud) => {
            try {
              const planoResponse = await planosService.obter(aud.plano_id);
              const usuarioResponse = await usuariosService.obter(aud.usuario_id);
              return {
                ...aud,
                plano: planoResponse.data.data.nome || 'N/A',
                usuario: `${usuarioResponse.data.data.first_name || ''} ${usuarioResponse.data.data.last_name || ''}`.trim() || usuarioResponse.data.data.email,
                campoAlterado: aud.campo_alterado,
                valorAnterior: aud.valor_anterior,
                valorNovo: aud.valor_novo,
                dataAlteracao: aud.data_alteracao
              };
            } catch (error) {
              return {
                ...aud,
                plano: 'N/A',
                usuario: 'N/A',
                campoAlterado: aud.campo_alterado,
                valorAnterior: aud.valor_anterior,
                valorNovo: aud.valor_novo,
                dataAlteracao: aud.data_alteracao
              };
            }
          })
        );
        
        setAuditorias(auditoriasCompletas);
      } catch (error) {
        console.error('Erro ao carregar auditoria:', error);
        setAuditorias([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAuditorias();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExportar = () => {
    // Implementar exportação
    alert('Exportando relatório...');
  };

  return (
    <div className="auditoria-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Auditoria de Planos</h1>
          <p className="page-subtitle">
            Relatório de alterações nos planos
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleExportar}>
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
            <input
              type="text"
              className="input"
              placeholder="Buscar por usuário..."
              value={filtros.usuario}
              onChange={(e) => handleFiltroChange('usuario', e.target.value)}
            />
          </div>
          
          <div className="input-group">
            <label className="label">Plano</label>
            <input
              type="text"
              className="input"
              placeholder="Buscar por plano..."
              value={filtros.plano}
              onChange={(e) => handleFiltroChange('plano', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando auditoria...</p>
          </div>
        ) : auditorias.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma alteração encontrada no período</p>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {auditorias.length} alteração(ões) encontrada(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Data de Alteração</th>
                    <th>Usuário</th>
                    <th>Plano</th>
                    <th>Campo Editado</th>
                    <th>Valor Anterior</th>
                    <th>Valor Novo</th>
                  </tr>
                </thead>
                <tbody>
                  {auditorias.map((auditoria) => (
                    <tr key={auditoria.id}>
                      <td>
                        {new Date(auditoria.dataAlteracao).toLocaleString('pt-BR')}
                      </td>
                      <td>{auditoria.usuario}</td>
                      <td>{auditoria.plano}</td>
                      <td>
                        <span className="badge badge-info">
                          {auditoria.campoAlterado}
                        </span>
                      </td>
                      <td className="valor-anterior">{auditoria.valorAnterior}</td>
                      <td className="valor-novo">{auditoria.valorNovo}</td>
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

export default AuditoriaPage;


