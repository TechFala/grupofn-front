import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { perguntasService, opcoesRespostaService } from '../../services/api';
import './PerguntaFormPage.css';

const PerguntaFormPage = () => {
  const navigate = useNavigate();
  const { questionarioId, id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    texto: '',
    tipo: 'texto-longo',
    ordem: 1,
    obrigatoria: false,
    questionario_id: questionarioId
  });
  const [opcoesResposta, setOpcoesResposta] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  // Tipos conforme requisitos Adm-19
  const tiposPergunta = [
    { value: 'texto-longo', label: 'Texto Longo', precisaOpcoes: false },
    { value: 'escolha-unica', label: 'Escolha Única', precisaOpcoes: true },
    { value: 'multipla-escolha', label: 'Múltipla Escolha', precisaOpcoes: true }
  ];

  useEffect(() => {
    if (isEdit && id) {
      const carregarPergunta = async () => {
        setLoading(true);
        try {
          const perguntaRes = await perguntasService.obter(id);
          const pergunta = perguntaRes.data.data;
          
          setFormData({
            texto: pergunta.texto || '',
            tipo: pergunta.tipo || 'texto-longo',
            ordem: pergunta.ordem || 1,
            obrigatoria: pergunta.obrigatoria || false,
            peso: 0, // Peso não existe na pergunta, só nas opções
            questionario_id: pergunta.questionario_id || questionarioId
          });

          // Carregar opções de resposta se existirem
          if (pergunta.tipo !== 'texto-longo') {
            try {
              const opcoesRes = await opcoesRespostaService.listar({
                filter: { pergunta_id: { _eq: id } },
                sort: ['ordem']
              });
              const opcoes = opcoesRes.data.data || [];
              setOpcoesResposta(opcoes.map((op, idx) => ({
                id: op.id,
                texto: op.texto || '',
                peso: op.peso || 0,
                ordem: op.ordem || idx + 1
              })));
            } catch (error) {
              console.error('Erro ao carregar opções:', error);
              setOpcoesResposta([]);
            }
          }
        } catch (error) {
          console.error('Erro ao carregar pergunta:', error);
          setErrors({ submit: 'Erro ao carregar pergunta.' });
        } finally {
          setLoading(false);
        }
      };
      carregarPergunta();
    }
  }, [id, isEdit, questionarioId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? parseFloat(value) || 0 : value)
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

  const handleAdicionarOpcao = () => {
    setOpcoesResposta(prev => [
      ...prev,
      { id: `temp-${Date.now()}`, texto: '', peso: 0, ordem: prev.length + 1 }
    ]);
  };

  const handleOpcaoChange = (id, field, value) => {
    setOpcoesResposta(prev =>
      prev.map(opcao =>
        opcao.id === id ? { ...opcao, [field]: value } : opcao
      )
    );
  };

  const handleRemoverOpcao = (id) => {
    setOpcoesResposta(prev => prev.filter(opcao => opcao.id !== id));
  };

  const tipoSelecionado = tiposPergunta.find(t => t.value === formData.tipo);
  const precisaOpcoes = tipoSelecionado?.precisaOpcoes || false;
  
  // Limpar opções quando mudar para tipo que não precisa
  useEffect(() => {
    if (!precisaOpcoes && opcoesResposta.length > 0) {
      setOpcoesResposta([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.tipo]);

  const validarFormulario = () => {
    const newErrors = {};

    if (!formData.texto.trim()) {
      newErrors.texto = 'Texto da pergunta é obrigatório';
    }

    if (precisaOpcoes) {
      if (opcoesResposta.length === 0) {
        newErrors.opcoes = 'Adicione pelo menos uma opção de resposta';
      } else {
        // Validar cada opção
        opcoesResposta.forEach((op, idx) => {
          if (!op.texto || !op.texto.trim()) {
            newErrors[`opcao-${idx}`] = 'Texto da opção é obrigatório';
          }
        });
      }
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
      // Preparar dados da pergunta conforme estrutura do Directus
      // Schema: id, questionario_id, texto, tipo, ordem, obrigatoria, status
      const perguntaData = {
        texto: formData.texto.trim(),
        tipo: formData.tipo,
        ordem: parseInt(formData.ordem) || 1,
        obrigatoria: formData.obrigatoria ? true : false,
        questionario_id: parseInt(questionarioId),
        status: 'ativo' // Campo obrigatório no schema
      };
      
      console.log('Dados da pergunta a serem salvos:', perguntaData);

      let perguntaId;

      if (isEdit) {
        // Atualizar pergunta existente
        console.log('Atualizando pergunta:', id, perguntaData);
        const updateRes = await perguntasService.atualizar(id, perguntaData);
        console.log('Resposta da atualização:', updateRes.data);
        perguntaId = id;
        
        // Deletar opções antigas
        try {
          const opcoesAntigas = await opcoesRespostaService.listar({
            filter: { pergunta_id: { _eq: id } }
          });
          if (opcoesAntigas.data?.data && opcoesAntigas.data.data.length > 0) {
            console.log('Deletando opções antigas:', opcoesAntigas.data.data.length);
            await Promise.all(
              opcoesAntigas.data.data.map(op => opcoesRespostaService.deletar(op.id))
            );
          }
        } catch (error) {
          console.error('Erro ao deletar opções antigas (pode não existir):', error);
          // Não falhar se não houver opções antigas
        }
      } else {
        // Criar nova pergunta
        console.log('Criando nova pergunta:', perguntaData);
        const novaPergunta = await perguntasService.criar(perguntaData);
        console.log('Resposta da criação:', novaPergunta.data);
        perguntaId = novaPergunta.data?.data?.id || novaPergunta.data?.id;
        
        if (!perguntaId) {
          throw new Error('Não foi possível obter o ID da pergunta criada');
        }
      }

      // Criar opções de resposta se necessário
      // Schema opcoes_resposta: id, pergunta_id, texto, valor_numerico, peso, ordem
      if (precisaOpcoes && opcoesResposta.length > 0) {
        const opcoesParaSalvar = opcoesResposta
          .filter(op => op.texto && op.texto.trim()) // Filtrar opções vazias
          .map((op, idx) => ({
            pergunta_id: parseInt(perguntaId),
            texto: op.texto.trim(),
            valor_numerico: null, // Campo existe no schema mas não estamos usando
            peso: parseFloat(op.peso) || 0, // Adm-19: "Cada pergunta/resposta receberá um peso diferente para cálculo do plano"
            ordem: idx + 1
          }));

        console.log('Criando opções de resposta:', opcoesParaSalvar);
        
        if (opcoesParaSalvar.length > 0) {
          try {
            const opcoesResults = await Promise.all(
              opcoesParaSalvar.map(op => {
                console.log('Criando opção:', op);
                return opcoesRespostaService.criar(op);
              })
            );
            console.log('Opções criadas:', opcoesResults.map(r => r.data));
          } catch (opcoesError) {
            console.error('Erro ao criar opções:', opcoesError);
            // Não falhar completamente se apenas as opções derem erro
            // A pergunta já foi salva
            throw new Error(`Pergunta salva, mas erro ao salvar opções: ${opcoesError.message}`);
          }
        }
      }

      navigate(`/admin/questionarios/${questionarioId}/editar`);
    } catch (error) {
      console.error('Erro ao salvar pergunta:', error);
      console.error('Detalhes do erro:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      
      let errorMessage = 'Erro ao salvar pergunta. Tente novamente.';
      
      if (error.response?.data?.errors) {
        errorMessage = error.response.data.errors[0]?.message || errorMessage;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setErrors({ 
        submit: errorMessage
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="pergunta-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando pergunta...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pergunta-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate(`/admin/questionarios/${questionarioId}/editar`)}
            >
              Questionário
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Pergunta' : 'Nova Pergunta'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Pergunta' : 'Nova Pergunta'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="pergunta-form">
          <div className="form-grid">
            <div className="input-group full-width">
              <label htmlFor="texto" className="label">
                Texto da Pergunta *
              </label>
              <textarea
                id="texto"
                name="texto"
                className={`input ${errors.texto ? 'input-error' : ''}`}
                value={formData.texto}
                onChange={handleChange}
                rows={3}
                placeholder="Digite a pergunta..."
                required
                disabled={saving}
              />
              {errors.texto && (
                <span className="error-message">{errors.texto}</span>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="tipo" className="label">
                Tipo de Pergunta *
              </label>
              <select
                id="tipo"
                name="tipo"
                className="input"
                value={formData.tipo}
                onChange={handleChange}
                required
                disabled={saving}
              >
                {tiposPergunta.map(tipo => (
                  <option key={tipo.value} value={tipo.value}>
                    {tipo.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="ordem" className="label">
                Ordem
              </label>
              <input
                type="number"
                id="ordem"
                name="ordem"
                className="input"
                value={formData.ordem}
                onChange={handleChange}
                min="1"
                disabled={saving}
              />
            </div>


            <div className="input-group full-width">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="obrigatoria"
                  checked={formData.obrigatoria}
                  onChange={handleChange}
                  disabled={saving}
                />
                <span>Pergunta obrigatória</span>
              </label>
            </div>
          </div>

          {precisaOpcoes ? (
            <div className="opcoes-section">
              <div className="opcoes-header">
                <h3 className="form-section-title">Opções de Resposta</h3>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleAdicionarOpcao}
                  disabled={saving}
                >
                  + Adicionar Opção
                </button>
              </div>

              {errors.opcoes && (
                <div className="error-message">{errors.opcoes}</div>
              )}

              {opcoesResposta.length === 0 && (
                <div className="info-message">
                  <p>Adicione pelo menos uma opção de resposta para este tipo de pergunta.</p>
                </div>
              )}

              <div className="opcoes-list">
                {opcoesResposta.map((opcao, index) => (
                  <div key={opcao.id} className="opcao-item">
                    <div className="opcao-header">
                      <span className="opcao-numero">{index + 1}</span>
                      <button
                        type="button"
                        className="opcao-remove"
                        onClick={() => handleRemoverOpcao(opcao.id)}
                        disabled={saving}
                        title="Remover opção"
                      >
                        ×
                      </button>
                    </div>
                    <div className="opcao-fields">
                      <div className="input-group">
                        <label className="label">Texto da Opção *</label>
                        <input
                          type="text"
                          className={`input ${errors[`opcao-${index}`] ? 'input-error' : ''}`}
                          value={opcao.texto || ''}
                          onChange={(e) => handleOpcaoChange(opcao.id, 'texto', e.target.value)}
                          placeholder="Ex: Sim, Não, etc."
                          disabled={saving}
                          required
                        />
                      </div>
                      <div className="input-group">
                        <label className="label">Peso da Opção</label>
                        <input
                          type="number"
                          step="0.1"
                          className="input"
                          value={opcao.peso || 0}
                          onChange={(e) => handleOpcaoChange(opcao.id, 'peso', parseFloat(e.target.value) || 0)}
                          placeholder="0"
                          disabled={saving}
                        />
                        <p className="input-hint">Peso usado no cálculo (conforme Adm-19)</p>
                      </div>
                    </div>
                    {errors[`opcao-${index}`] && (
                      <div className="error-message">{errors[`opcao-${index}`]}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="info-section">
              <div className="info-message">
                <p><strong>Tipo: Texto Longo</strong></p>
                <p>Este tipo permite resposta livre em texto. Não requer opções de resposta.</p>
              </div>
            </div>
          )}

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate(`/admin/questionarios/${questionarioId}/editar`)}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PerguntaFormPage;
