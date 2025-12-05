import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { questionariosService, planosService, simulacoesService, empresasService, configuracoesService } from '../../services/api';
import SimulacaoPageEnhanced from './SimulacaoPageEnhanced';
import './SimulacaoPage.css';

const SimulacaoPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    temCnpj: '',
    vaiAbrirEmpresa: '',
    trocarContador: '',
    cnpj: '',
    cnae: '',
    faturamento: '',
    regimeTributario: '',
    quantidadeFuncionarios: '',
    nichoAtividade: '',
    nome: '',
    email: '',
    telefone: '',
    cpf: ''
  });
  const [errors, setErrors] = useState({});
  const [planosSugeridos, setPlanosSugeridos] = useState([]);
  const [temRestricao, setTemRestricao] = useState(false);
  const [perguntas, setPerguntas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Buscar questionário configurado
  useEffect(() => {
    const fetchQuestionario = async () => {
      setLoading(true);
      try {
        // Primeiro, buscar configurações para ver qual questionário usar
        let questionarioId = null;
        try {
          const configRes = await configuracoesService.obter();
          if (configRes.data.data?.questionario_simulacao_id) {
            questionarioId = configRes.data.data.questionario_simulacao_id;
          }
        } catch (error) {
          console.warn('Erro ao buscar configurações, usando fallback:', error);
        }

        // Buscar questionário configurado ou usar fallback
        let response;
        if (questionarioId) {
          // Buscar questionário específico
          const questionarioRes = await questionariosService.obter(questionarioId);
          if (questionarioRes.data.data && questionarioRes.data.data.status === 'ativo') {
            response = {
              data: {
                data: [questionarioRes.data.data]
              }
            };
          }
        }

        // Se não encontrou pelo ID configurado, usar fallback
        if (!response) {
          response = await questionariosService.listar({
            filter: {
              tipo: { _eq: 'simulacao_prospect' },
              status: { _eq: 'ativo' }
            },
            fields: ['*', 'perguntas.*'],
            sort: ['-date_created'],
            limit: 1
          });
        }

        if (response.data.data && response.data.data.length > 0) {
          const questionario = response.data.data[0];
          // Ordenar perguntas por ordem
          const perguntasOrdenadas = (questionario.perguntas || [])
            .sort((a, b) => (a.ordem || 0) - (b.ordem || 0))
            .map(p => ({
              id: p.id,
              campo: p.campo || p.id,
              pergunta: p.pergunta || p.texto || '',
              tipo: p.tipo || 'texto',
              opcoes: p.opcoes || [],
              placeholder: p.placeholder || '',
              obrigatorio: p.obrigatorio !== false,
              peso: p.peso || 1
            }));
          setPerguntas(perguntasOrdenadas);
        } else {
          // Fallback para perguntas padrão se não encontrar questionário
          setPerguntas([
            {
              id: 'temCnpj',
              campo: 'temCnpj',
              pergunta: 'Você já possui CNPJ?',
              tipo: 'escolha-unica',
              opcoes: [
                { valor: 'sim', label: 'Sim' },
                { valor: 'nao', label: 'Não' }
              ],
              obrigatorio: true
            },
            {
              id: 'vaiAbrirEmpresa',
              campo: 'vaiAbrirEmpresa',
              pergunta: 'Você vai abrir uma empresa?',
              tipo: 'escolha-unica',
              opcoes: [
                { valor: 'sim', label: 'Sim' },
                { valor: 'nao', label: 'Não' },
                { valor: 'talvez', label: 'Talvez' }
              ],
              obrigatorio: true
            },
            {
              id: 'trocarContador',
              campo: 'trocarContador',
              pergunta: 'Você está pensando em trocar de contador?',
              tipo: 'escolha-unica',
              opcoes: [
                { valor: 'sim', label: 'Sim' },
                { valor: 'nao', label: 'Não' }
              ],
              obrigatorio: true
            },
            {
              id: 'cnae',
              campo: 'cnae',
              pergunta: 'Qual é a atividade principal da sua empresa? (CNAE)',
              tipo: 'texto',
              placeholder: 'Digite o CNAE ou descrição da atividade',
              obrigatorio: true
            },
            {
              id: 'faturamento',
              campo: 'faturamento',
              pergunta: 'Qual é o faturamento mensal aproximado?',
              tipo: 'numero',
              placeholder: 'R$ 0,00',
              obrigatorio: true
            },
            {
              id: 'regimeTributario',
              campo: 'regimeTributario',
              pergunta: 'Qual é o regime tributário?',
              tipo: 'escolha-unica',
              opcoes: [
                { valor: 'simples-nacional', label: 'Simples Nacional' },
                { valor: 'lucro-presumido', label: 'Lucro Presumido' },
                { valor: 'lucro-real', label: 'Lucro Real' },
                { valor: 'nao-sei', label: 'Não sei' }
              ],
              obrigatorio: true
            },
            {
              id: 'quantidadeFuncionarios',
              campo: 'quantidadeFuncionarios',
              pergunta: 'Quantos funcionários a empresa possui?',
              tipo: 'numero',
              placeholder: '0',
              obrigatorio: true
            },
            {
              id: 'nichoAtividade',
              campo: 'nichoAtividade',
              pergunta: 'Informações sobre o nicho de atividade do cliente',
              tipo: 'texto-longo',
              placeholder: 'Descreva o nicho de atividade...',
              obrigatorio: false
            }
          ]);
        }
      } catch (error) {
        console.error('Erro ao carregar questionário:', error);
        // Usar perguntas padrão em caso de erro
        setPerguntas([]);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestionario();
  }, []);

  const handleChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar erro do campo
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = (currentStep) => {
    const newErrors = {};
    
    // Validar perguntas do step atual baseado no questionário carregado
    if (perguntas.length > 0) {
      const perguntasStep1 = perguntas.slice(0, 3);
      const perguntasStep2 = perguntas.slice(3);
      
      if (currentStep === 1) {
        perguntasStep1.forEach(p => {
          if (p.obrigatorio && !formData[p.campo]) {
            newErrors[p.campo] = p.tipo === 'escolha-unica' ? 'Selecione uma opção' : 'Campo obrigatório';
          }
        });
      } else if (currentStep === 2) {
        perguntasStep2.forEach(p => {
          if (p.obrigatorio && !formData[p.campo]) {
            newErrors[p.campo] = p.tipo === 'escolha-unica' ? 'Selecione uma opção' : 'Campo obrigatório';
          }
        });
      }
    } else {
      // Fallback para validação padrão
      if (currentStep === 1) {
        if (!formData.temCnpj) newErrors.temCnpj = 'Selecione uma opção';
        if (!formData.vaiAbrirEmpresa) newErrors.vaiAbrirEmpresa = 'Selecione uma opção';
        if (!formData.trocarContador) newErrors.trocarContador = 'Selecione uma opção';
      } else if (currentStep === 2) {
        if (!formData.cnae) newErrors.cnae = 'Campo obrigatório';
        if (!formData.faturamento) newErrors.faturamento = 'Campo obrigatório';
        if (!formData.regimeTributario) newErrors.regimeTributario = 'Selecione uma opção';
        if (!formData.quantidadeFuncionarios) newErrors.quantidadeFuncionarios = 'Campo obrigatório';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (!validateStep(step)) {
      return;
    }
    
    if (step === 2) {
      // Verificar restrições CNAE/CNPJ
      try {
        let temRestricaoCNAE = false;
        let temRestricaoCNPJ = false;

        // Verificar se CNAE está na lista de exceções
        if (formData.cnae) {
          const empresasRes = await empresasService.listar({
            filter: {
              cnae: { _icontains: formData.cnae },
              excecao: { _eq: true }
            },
            limit: 1
          });
          temRestricaoCNAE = empresasRes.data.data && empresasRes.data.data.length > 0;
        }

        // Verificar se CNPJ está na lista de exceções
        if (formData.cnpj) {
          const empresasRes = await empresasService.listar({
            filter: {
              cnpj: { _eq: formData.cnpj },
              excecao: { _eq: true }
            },
            limit: 1
          });
          temRestricaoCNPJ = empresasRes.data.data && empresasRes.data.data.length > 0;
        }

        const temRestricao = temRestricaoCNAE || temRestricaoCNPJ;
        setTemRestricao(temRestricao);
        
        if (!temRestricao) {
          // Calcular pontuação baseada nas respostas
          let pontuacao = 0;
          perguntas.forEach(p => {
            const valor = formData[p.campo];
            if (valor && p.peso) {
              // Lógica simples de pontuação (pode ser melhorada)
              if (p.tipo === 'escolha-unica') {
                pontuacao += p.peso;
              } else if (p.tipo === 'numero') {
                const num = parseFloat(valor) || 0;
                pontuacao += Math.floor(num / 1000) * p.peso;
              } else {
                pontuacao += p.peso;
              }
            }
          });

          // Buscar planos sugeridos baseado na pontuação
          const planosRes = await planosService.listar({
            filter: {
              status: { _eq: 'ativo' },
              pontuacao_minima: { _lte: pontuacao }
            },
            fields: ['*'],
            sort: ['pontuacao_minima', 'ordem']
          });

          const planosData = (planosRes.data.data || []).map(p => ({
            id: p.id,
            nome: p.nome,
            funcionalidades: p.funcionalidades || '',
            documentosNecessarios: p.documentos_necessarios || '',
            tempoOnboarding: p.tempo_onboarding || ''
          }));

          setPlanosSugeridos(planosData);
        }
      } catch (error) {
        console.error('Erro ao verificar restrições ou buscar planos:', error);
        setTemRestricao(false);
        setPlanosSugeridos([]);
      }
    }
    
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.nome || !formData.email || !formData.telefone) {
      setErrors({
        submit: 'Preencha todos os campos de contato'
      });
      return;
    }
    
    try {
      // Enviar dados para API
      await simulacoesService.criar({
        tipo: 'prospect',
        respostas: formData,
        planos_sugeridos: planosSugeridos.map(p => p.id),
        tem_restricao: temRestricao,
        pontuacao: calcularPontuacao()
      });
      
      // Redirecionar para página de resultado
      navigate('/simulacao/resultado', { 
        state: { 
          planosSugeridos, 
          temRestricao,
          formData 
        } 
      });
    } catch (error) {
      console.error('Erro ao enviar simulação:', error);
      setErrors({ submit: 'Erro ao enviar dados. Tente novamente.' });
    }
  };

  const calcularPontuacao = () => {
    let pontuacao = 0;
    perguntas.forEach(p => {
      const valor = formData[p.campo];
      if (valor && p.peso) {
        if (p.tipo === 'escolha-unica') {
          pontuacao += p.peso;
        } else if (p.tipo === 'numero') {
          const num = parseFloat(valor) || 0;
          pontuacao += Math.floor(num / 1000) * p.peso;
        } else {
          pontuacao += p.peso;
        }
      }
    });
    return pontuacao;
  };

  const renderPergunta = (pergunta) => {
    const campo = pergunta.campo || pergunta.id;
    const valor = formData[campo];
    
    return (
      <div key={pergunta.id} className="input-group">
        <label className="label">
          {pergunta.pergunta}
          {pergunta.obrigatorio && <span className="required">*</span>}
        </label>
        {pergunta.tipo === 'escolha-unica' && (
          <div className="radio-group">
            {pergunta.opcoes && pergunta.opcoes.map((opcao) => (
              <label key={opcao.valor || opcao.value} className="radio-label">
                <input
                  type="radio"
                  name={campo}
                  value={opcao.valor || opcao.value}
                  checked={valor === (opcao.valor || opcao.value)}
                  onChange={(e) => handleChange(campo, e.target.value)}
                />
                <span>{opcao.label || opcao.texto}</span>
              </label>
            ))}
          </div>
        )}
        {pergunta.tipo === 'texto' && (
          <input
            type="text"
            className={`input ${errors[campo] ? 'input-error' : ''}`}
            value={valor || ''}
            onChange={(e) => handleChange(campo, e.target.value)}
            placeholder={pergunta.placeholder}
          />
        )}
        {pergunta.tipo === 'numero' && (
          <input
            type="number"
            className={`input ${errors[campo] ? 'input-error' : ''}`}
            value={valor || ''}
            onChange={(e) => handleChange(campo, e.target.value)}
            placeholder={pergunta.placeholder}
          />
        )}
        {pergunta.tipo === 'texto-longo' && (
          <textarea
            className={`input ${errors[campo] ? 'input-error' : ''}`}
            value={valor || ''}
            onChange={(e) => handleChange(campo, e.target.value)}
            placeholder={pergunta.placeholder}
            rows={4}
          />
        )}
        {errors[campo] && (
          <span className="error-message">{errors[campo]}</span>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="simulacao-page">
        <div className="container">
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando questionário...</p>
          </div>
        </div>
      </div>
    );
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        const perguntasStep1 = perguntas.length > 0 ? perguntas.slice(0, 3) : [];
        return (
          <div className="simulacao-step">
            <p className="editavel-disclaimer">
              <em>📝 Este formulário é facilmente editável através do sistema de gestão, permitindo alterar perguntas, opções e fluxo sem necessidade de programadores.</em>
            </p>
            <h2 className="simulacao-step-title">Perguntas Iniciais</h2>
            <div className="simulacao-questions">
              {perguntasStep1.length > 0 ? (
                perguntasStep1.map(renderPergunta)
              ) : (
                <p>Nenhuma pergunta configurada. Configure um questionário no admin.</p>
              )}
            </div>
            <div className="simulacao-actions">
              <button type="button" className="btn btn-primary" onClick={handleNext}>
                Avançar
              </button>
            </div>
          </div>
        );
        
      case 2:
        const perguntasStep2 = perguntas.length > 0 ? perguntas.slice(3) : [];
        return (
          <div className="simulacao-step">
            <h2 className="simulacao-step-title">Informações da Empresa</h2>
            <div className="simulacao-questions">
              {perguntasStep2.length > 0 ? (
                perguntasStep2.map(renderPergunta)
              ) : (
                <p>Nenhuma pergunta configurada. Configure um questionário no admin.</p>
              )}
            </div>
            <div className="simulacao-actions">
              <button type="button" className="btn btn-ghost" onClick={handleBack}>
                Voltar
              </button>
              <button type="button" className="btn btn-primary" onClick={handleNext}>
                Avançar
              </button>
            </div>
          </div>
        );
        
      case 3:
        if (temRestricao) {
          return (
            <div className="simulacao-step">
              <h2 className="simulacao-step-title">Entre em Contato</h2>
              <p className="simulacao-message">
                Com base nas informações fornecidas, nossa equipe entrará em contato 
                para apresentar as melhores soluções para o seu negócio.
              </p>
              <form onSubmit={handleSubmit} className="simulacao-form">
                <div className="input-group">
                  <label className="label">Nome Completo</label>
                  <input
                    type="text"
                    className="input"
                    value={formData.nome}
                    onChange={(e) => handleChange('nome', e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <label className="label">E-mail</label>
                  <input
                    type="email"
                    className="input"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <label className="label">Telefone</label>
                  <input
                    type="tel"
                    className="input"
                    value={formData.telefone}
                    onChange={(e) => handleChange('telefone', e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <label className="label">CPF</label>
                  <input
                    type="text"
                    className="input"
                    value={formData.cpf}
                    onChange={(e) => handleChange('cpf', e.target.value)}
                  />
                </div>
                {errors.submit && (
                  <div className="error-message">{errors.submit}</div>
                )}
                <div className="simulacao-actions">
                  <button type="button" className="btn btn-ghost" onClick={handleBack}>
                    Voltar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Enviar
                  </button>
                </div>
              </form>
            </div>
          );
        } else {
          return (
            <div className="simulacao-step">
              <h2 className="simulacao-step-title">Planos Sugeridos</h2>
              <p className="simulacao-message">
                Com base nas suas respostas, estes são os planos mais indicados para você:
              </p>
              <div className="planos-grid">
                {planosSugeridos.map((plano) => (
                  <div key={plano.id} className="plano-card">
                    <h3 className="plano-nome">{plano.nome}</h3>
                    <div className="plano-funcionalidades">
                      <p><strong>Funcionalidades:</strong></p>
                      <p>{plano.funcionalidades}</p>
                    </div>
                    <p className="plano-valor">Valor a partir de: R$ ***</p>
                  </div>
                ))}
              </div>
              <div className="simulacao-actions">
                <button type="button" className="btn btn-ghost" onClick={handleBack}>
                  Voltar
                </button>
                <button type="button" className="btn btn-primary" onClick={() => setStep(4)}>
                  Continuar
                </button>
              </div>
            </div>
          );
        }
        
      case 4:
        return (
          <div className="simulacao-step">
            <h2 className="simulacao-step-title">Entre em Contato</h2>
            <p className="simulacao-message">
              Preencha seus dados para que nossa equipe entre em contato e apresente 
              os valores e condições dos planos.
            </p>
            <form onSubmit={handleSubmit} className="simulacao-form">
              <div className="input-group">
                <label className="label">Nome Completo</label>
                <input
                  type="text"
                  className="input"
                  value={formData.nome}
                  onChange={(e) => handleChange('nome', e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <label className="label">E-mail</label>
                <input
                  type="email"
                  className="input"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <label className="label">Telefone</label>
                <input
                  type="tel"
                  className="input"
                  value={formData.telefone}
                  onChange={(e) => handleChange('telefone', e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <label className="label">CPF</label>
                <input
                  type="text"
                  className="input"
                  value={formData.cpf}
                  onChange={(e) => handleChange('cpf', e.target.value)}
                />
              </div>
              {errors.submit && (
                <div className="error-message">{errors.submit}</div>
              )}
              <div className="simulacao-actions">
                <button type="button" className="btn btn-ghost" onClick={handleBack}>
                  Voltar
                </button>
                <button type="submit" className="btn btn-primary">
                  Enviar
                </button>
              </div>
            </form>
          </div>
        );
        
      default:
        return null;
    }
  };

  // Usar o novo componente melhorado
  return <SimulacaoPageEnhanced />;
  
  // Código antigo mantido para referência
  /*
  return (
    <div className="simulacao-page">
      <div className="container">
        <div className="simulacao-header">
          <h1 className="simulacao-title">Simule o seu plano FN</h1>
          <p className="simulacao-subtitle">
            Responda algumas perguntas e descubra o melhor plano para o seu negócio
          </p>
        </div>
        
        <div className="simulacao-progress">
          <div className="simulacao-progress-bar">
            <div 
              className="simulacao-progress-fill"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
          <div className="simulacao-progress-steps">
            {[1, 2, 3, 4].map((s) => (
              <div 
                key={s} 
                className={`simulacao-progress-step ${s <= step ? 'active' : ''}`}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
        
        <div className="simulacao-content">
          <div className="simulacao-card">
            {renderStep()}
          </div>
        </div>
      </div>
    </div>
  );
  */
};

export default SimulacaoPage;


