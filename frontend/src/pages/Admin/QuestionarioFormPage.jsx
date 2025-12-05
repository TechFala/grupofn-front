import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { questionariosService, perguntasService } from '../../services/api';
import '../../styles/form-pages.css';
import './QuestionarioFormPage.css';

const QuestionarioFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    nome: '',
    tipo: '',
    descricao: '',
    status: 'ativo',
    usar_pontuacao: false
  });
  const [perguntas, setPerguntas] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  const tiposQuestionario = [
    { value: 'simulacao_prospect', label: 'Simulação para Prospects' },
    { value: 'simulacao_cliente', label: 'Simulação para Clientes' },
    { value: 'pesquisa_satisfacao', label: 'Pesquisa de Satisfação' }
  ];

  useEffect(() => {
    if (isEdit && id) {
      const carregarQuestionario = async () => {
        setLoading(true);
        try {
          const questionarioRes = await questionariosService.obter(id);
          const questionario = questionarioRes.data.data;
          
          setFormData({
            nome: questionario.nome || '',
            tipo: questionario.tipo || '',
            descricao: questionario.descricao || '',
            status: questionario.status || 'ativo',
            usar_pontuacao: questionario.usar_pontuacao || false
          });

          // Carregar perguntas do questionário
          try {
            const perguntasRes = await perguntasService.listar({
              filter: { questionario_id: { _eq: parseInt(id) } },
              sort: ['ordem'],
              fields: ['*', 'opcoes_resposta.*']
            });
            const perguntasData = perguntasRes.data.data || [];
            setPerguntas(perguntasData);
          } catch (error) {
            console.error('Erro ao carregar perguntas:', error);
            setPerguntas([]);
          }
        } catch (error) {
          console.error('Erro ao carregar questionário:', error);
          setErrors({ submit: 'Erro ao carregar questionário.' });
        } finally {
          setLoading(false);
        }
      };
      carregarQuestionario();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Limpar erro do campo
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleAdicionarPergunta = () => {
    if (!id) {
      setErrors({ submit: 'Salve o questionário primeiro antes de adicionar perguntas.' });
      return;
    }
    navigate(`/admin/questionarios/${id}/perguntas/nova`);
  };

  const handleRemoverPergunta = async (perguntaId) => {
    if (!window.confirm('Deseja remover esta pergunta do questionário?')) {
      return;
    }

    try {
      await perguntasService.deletar(perguntaId);
      setPerguntas(prev => prev.filter(p => p.id !== perguntaId));
    } catch (error) {
      console.error('Erro ao remover pergunta:', error);
      setErrors({ submit: 'Erro ao remover pergunta.' });
    }
  };

  const validarFormulario = () => {
    const newErrors = {};

    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }

    if (!formData.tipo) {
      newErrors.tipo = 'Tipo é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }

    setSaving(true);
    setErrors({});
    
    try {
      const questionarioData = {
        nome: formData.nome.trim(),
        tipo: formData.tipo,
        descricao: formData.descricao?.trim() || null,
        status: formData.status,
        usar_pontuacao: formData.usar_pontuacao || false
      };

      console.log('Salvando questionário:', questionarioData);

      let questionarioId = id;
      
      if (isEdit) {
        await questionariosService.atualizar(id, questionarioData);
      } else {
        const novoQuestionario = await questionariosService.criar(questionarioData);
        questionarioId = novoQuestionario.data?.data?.id || novoQuestionario.data?.id;
        if (questionarioId) {
          // Redirecionar para a página de edição onde pode adicionar perguntas
          navigate(`/admin/questionarios/${questionarioId}/editar`);
          return;
        }
      }

      // Se já tinha ID e salvou, permanecer na página de edição
      if (questionarioId) {
        // Não navegar, apenas mostrar mensagem de sucesso
        setErrors({ success: 'Questionário salvo com sucesso! Agora você pode adicionar perguntas.' });
        return;
      }

      navigate('/admin/questionarios');
    } catch (error) {
      console.error('Erro ao salvar questionário:', error);
      setErrors({ 
        submit: error.response?.data?.errors?.[0]?.message || 'Erro ao salvar questionário. Tente novamente.' 
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="form-page-base">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando questionário...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-page-base">
      <div className="form-page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/admin/questionarios')}
            >
              Questionários
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Questionário' : 'Novo Questionário'}
            </span>
          </div>
          <h1 className="form-page-title">
            {isEdit ? 'Editar Questionário' : 'Novo Questionário'}
          </h1>
          <p className="form-page-subtitle">
            {isEdit 
              ? 'Edite as informações do questionário e gerencie suas perguntas'
              : 'Crie um novo questionário para simulações ou pesquisas de satisfação'
            }
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="questionario-form">
          <div className="form-section">
            <h2 className="form-section-title">Informações Básicas</h2>
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="nome" className="label">
                  Nome do Questionário *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  className={`input ${errors.nome ? 'input-error' : ''}`}
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Ex: Simulação para Prospects"
                  required
                  disabled={saving}
                />
                {errors.nome && (
                  <span className="error-message">{errors.nome}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="tipo" className="label">
                  Tipo de Questionário *
                </label>
                <select
                  id="tipo"
                  name="tipo"
                  className={`input ${errors.tipo ? 'input-error' : ''}`}
                  value={formData.tipo}
                  onChange={handleChange}
                  required
                  disabled={saving || isEdit}
                >
                  <option value="">Selecione o tipo</option>
                  {tiposQuestionario.map(tipo => (
                    <option key={tipo.value} value={tipo.value}>
                      {tipo.label}
                    </option>
                  ))}
                </select>
                {errors.tipo && (
                  <span className="error-message">{errors.tipo}</span>
                )}
                <p className="input-hint">
                  {formData.tipo === 'pesquisa_satisfacao' 
                    ? 'Pesquisas de satisfação geralmente não usam pontuação'
                    : 'Simulações usam pontuação para sugerir planos'}
                </p>
              </div>

              <div className="input-group">
                <label htmlFor="status" className="label">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  className="input"
                  value={formData.status}
                  onChange={handleChange}
                  disabled={saving}
                >
                  <option value="ativo">Ativo</option>
                  <option value="inativo">Inativo</option>
                </select>
                <p className="input-hint">Apenas questionários ativos aparecem na simulação</p>
              </div>

              <div className="input-group full-width">
                <label htmlFor="descricao" className="label">
                  Descrição
                </label>
                <textarea
                  id="descricao"
                  name="descricao"
                  className="input"
                  value={formData.descricao}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Descreva o propósito deste questionário..."
                  disabled={saving}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="form-section-title">Configurações de Pontuação</h2>
            <div className="form-grid">
              <div className="input-group full-width">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="usar_pontuacao"
                    checked={formData.usar_pontuacao}
                    onChange={handleChange}
                    disabled={saving}
                  />
                  <div>
                    <span>Usar sistema de pontuação para cálculo de planos</span>
                    <p className="input-hint">
                      Se marcado, as respostas terão pesos e será calculada uma pontuação total. 
                      Use isso para questionários de simulação. Desmarque para pesquisas de satisfação.
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {isEdit && (
            <div className="form-section">
              <div className="perguntas-header">
                <div>
                  <h2 className="form-section-title">Perguntas</h2>
                  <p className="section-subtitle">
                    {perguntas.length} pergunta(s) cadastrada(s)
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleAdicionarPergunta}
                  disabled={saving}
                >
                  + Adicionar Pergunta
                </button>
              </div>

              {perguntas.length === 0 ? (
                <div className="empty-perguntas">
                  <p>Nenhuma pergunta adicionada ainda.</p>
                  <p className="hint">Clique em "Adicionar Pergunta" para começar.</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleAdicionarPergunta}
                    disabled={saving}
                  >
                    Adicionar Primeira Pergunta
                  </button>
                </div>
              ) : (
                <div className="perguntas-list">
                  {perguntas.map((pergunta, index) => (
                    <div key={pergunta.id} className="pergunta-item">
                      <div className="pergunta-content">
                        <div className="pergunta-header">
                          <span className="pergunta-ordem">#{pergunta.ordem || index + 1}</span>
                          <div className="pergunta-info">
                            <h3 className="pergunta-texto">{pergunta.texto}</h3>
                            <div className="pergunta-meta">
                              <span className="badge badge-info">{pergunta.tipo}</span>
                              {pergunta.obrigatoria && (
                                <span className="badge badge-warning badge-sm">Obrigatória</span>
                              )}
                              {formData.usar_pontuacao && pergunta.tipo !== 'texto-longo' && (
                                <span className="badge badge-success badge-sm">Com pontuação</span>
                              )}
                            </div>
                          </div>
                        </div>
                        {pergunta.opcoes_resposta && pergunta.opcoes_resposta.length > 0 && (
                          <div className="pergunta-opcoes">
                            <strong>Opções:</strong>
                            <div className="opcoes-lista">
                              {pergunta.opcoes_resposta.map((op, idx) => (
                                <div key={idx} className="opcao-item-small">
                                  <span>{op.texto}</span>
                                  {formData.usar_pontuacao && (
                                    <span className="opcao-peso">Peso: {op.peso || 0}</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="pergunta-actions">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/admin/questionarios/${id}/perguntas/${pergunta.id}/editar`)}
                          title="Editar pergunta"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="btn btn-error btn-sm"
                          onClick={() => handleRemoverPergunta(pergunta.id)}
                          title="Remover pergunta"
                        >
                          Remover
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {errors.submit && (
            <div className={`${errors.success ? 'success-message' : 'error-message'}`}>
              {errors.submit}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/admin/questionarios')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar Questionário'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuestionarioFormPage;
