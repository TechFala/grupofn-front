import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { questionariosService } from '../../services/api';
import './QuestionariosListPage.css';

const QuestionariosListPage = () => {
  const navigate = useNavigate();
  const [questionarios, setQuestionarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    tipo: '',
    status: ''
  });

  useEffect(() => {
    const fetchQuestionarios = async () => {
      setLoading(true);
      try {
        const params = {
          fields: ['*', 'perguntas.id'],
          sort: ['-date_created']
        };

        // Adicionar filtros
        if (filtros.busca) {
          params.filter = { nome: { _icontains: filtros.busca } };
        }
        if (filtros.tipo) {
          params.filter = { ...params.filter, tipo: { _eq: filtros.tipo } };
        }
        if (filtros.status) {
          params.filter = { ...params.filter, status: { _eq: filtros.status } };
        }

        const response = await questionariosService.listar(params);
        const questionariosData = (response.data.data || []).map(q => ({
          id: q.id,
          nome: q.nome || 'Sem nome',
          tipo: q.tipo || '',
          status: q.status || 'inativo',
          dataCriacao: q.date_created || new Date().toISOString(),
          perguntas: Array.isArray(q.perguntas) ? q.perguntas.length : 0
        }));
        setQuestionarios(questionariosData);
      } catch (error) {
        console.error('Erro ao carregar questionários:', error);
        setQuestionarios([]);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestionarios();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNovoQuestionario = () => {
    navigate('/admin/questionarios/novo');
  };

  const getTipoLabel = (tipo) => {
    const tipos = {
      'simulacao_prospect': 'Simulação para Prospects',
      'simulacao_cliente': 'Simulação para Clientes',
      'pesquisa_satisfacao': 'Pesquisa de Satisfação'
    };
    return tipos[tipo] || tipo;
  };

  return (
    <div className="questionarios-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Questionários</h1>
          <p className="page-subtitle">
            Gerencie os questionários do sistema
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovoQuestionario}>
          + Novo Questionário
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
              value={filtros.tipo}
              onChange={(e) => handleFiltroChange('tipo', e.target.value)}
            >
              <option value="">Todos os tipos</option>
              <option value="simulacao_prospect">Simulação para Prospects</option>
              <option value="simulacao_cliente">Simulação para Clientes</option>
              <option value="pesquisa_satisfacao">Pesquisa de Satisfação</option>
            </select>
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
            </select>
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando questionários...</p>
          </div>
        ) : questionarios.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum questionário encontrado</p>
            <button className="btn btn-primary" onClick={handleNovoQuestionario}>
              Criar primeiro questionário
            </button>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {questionarios.length} questionário(s) encontrado(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Tipo</th>
                    <th>Perguntas</th>
                    <th>Status</th>
                    <th>Data de Criação</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {questionarios.map((questionario) => (
                    <tr key={questionario.id}>
                      <td>
                        <Link 
                          to={`/admin/questionarios/${questionario.id}`}
                          className="table-link"
                        >
                          {questionario.nome}
                        </Link>
                      </td>
                      <td>
                        <span className="badge badge-info">
                          {getTipoLabel(questionario.tipo)}
                        </span>
                      </td>
                      <td>{questionario.perguntas} pergunta(s)</td>
                      <td>
                        <span className={`badge ${questionario.status === 'ativo' ? 'badge-success' : 'badge-error'}`}>
                          {questionario.status}
                        </span>
                      </td>
                      <td>
                        {new Date(questionario.dataCriacao).toLocaleDateString('pt-BR')}
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/admin/questionarios/${questionario.id}`)}
                            title="Visualizar"
                          >
                            Ver
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/admin/questionarios/${questionario.id}/editar`)}
                            title="Editar"
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => {/* Duplicar */}}
                            title="Duplicar"
                          >
                            Duplicar
                          </button>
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

export default QuestionariosListPage;

