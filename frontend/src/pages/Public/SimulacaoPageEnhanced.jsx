import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SimulacaoPageEnhanced.css';

// Mock de perguntas - deixar claro que são editáveis
const MOCK_PERGUNTAS = [
  {
    id: 1,
    pergunta: 'Qual é o faturamento mensal aproximado da sua empresa?',
    tipo: 'escolha-unica',
    opcoes: [
      { valor: 'ate-10k', label: 'Até R$ 10.000' },
      { valor: '10k-50k', label: 'R$ 10.000 a R$ 50.000' },
      { valor: '50k-200k', label: 'R$ 50.000 a R$ 200.000' },
      { valor: '200k-500k', label: 'R$ 200.000 a R$ 500.000' },
      { valor: 'acima-500k', label: 'Acima de R$ 500.000' }
    ],
    obrigatorio: true
  },
  {
    id: 2,
    pergunta: 'Quantos funcionários sua empresa possui?',
    tipo: 'escolha-unica',
    opcoes: [
      { valor: 'sem-funcionarios', label: 'Sem funcionários (MEI)' },
      { valor: '1-5', label: '1 a 5 funcionários' },
      { valor: '6-20', label: '6 a 20 funcionários' },
      { valor: '21-50', label: '21 a 50 funcionários' },
      { valor: 'acima-50', label: 'Acima de 50 funcionários' }
    ],
    obrigatorio: true
  },
  {
    id: 3,
    pergunta: 'Qual é o regime tributário atual?',
    tipo: 'escolha-unica',
    opcoes: [
      { valor: 'simples-nacional', label: 'Simples Nacional' },
      { valor: 'lucro-presumido', label: 'Lucro Presumido' },
      { valor: 'lucro-real', label: 'Lucro Real' },
      { valor: 'nao-sei', label: 'Não sei / Ainda não definido' }
    ],
    obrigatorio: true
  },
  {
    id: 4,
    pergunta: 'Você já possui CNPJ?',
    tipo: 'escolha-unica',
    opcoes: [
      { valor: 'sim', label: 'Sim, já tenho CNPJ' },
      { valor: 'nao', label: 'Não, ainda não tenho' },
      { valor: 'em-processo', label: 'Em processo de abertura' }
    ],
    obrigatorio: true
  },
  {
    id: 5,
    pergunta: 'Qual é o principal setor de atuação?',
    tipo: 'escolha-unica',
    opcoes: [
      { valor: 'comercio', label: 'Comércio' },
      { valor: 'servicos', label: 'Serviços' },
      { valor: 'industria', label: 'Indústria' },
      { valor: 'tecnologia', label: 'Tecnologia' },
      { valor: 'outros', label: 'Outros' }
    ],
    obrigatorio: true
  },
  {
    id: 6,
    pergunta: 'Qual é o principal desafio contábil/fiscal que você enfrenta?',
    tipo: 'escolha-unica',
    opcoes: [
      { valor: 'organizacao', label: 'Organização de documentos' },
      { valor: 'impostos', label: 'Cálculo e pagamento de impostos' },
      { valor: 'folha-pagamento', label: 'Folha de pagamento' },
      { valor: 'relatorios', label: 'Relatórios gerenciais' },
      { valor: 'outros', label: 'Outros desafios' }
    ],
    obrigatorio: true
  }
];

const SimulacaoPageEnhanced = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isAnimating, setIsAnimating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showCnpjForm, setShowCnpjForm] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [showWhatsAppPopup, setShowWhatsAppPopup] = useState(false);
  const [cnpjData, setCnpjData] = useState({ cnpj: '', nome: '', email: '', telefone: '' });
  const navigate = useNavigate();

  const totalSteps = MOCK_PERGUNTAS.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  useEffect(() => {
    // Animação de entrada inicial
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 600);
    return () => clearTimeout(timer);
  }, [currentStep]);

  const handleAnswer = (perguntaId, valor) => {
    setFormData(prev => ({
      ...prev,
      [perguntaId]: valor
    }));

    // Fade out atual, depois avançar
    setIsAnimating(true);
    setTimeout(() => {
      if (currentStep < totalSteps - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        // Última pergunta respondida, mostrar formulário de CNPJ
        setShowCnpjForm(true);
      }
      setIsAnimating(false);
    }, 300);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(currentStep - 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const handleCnpjSubmit = (e) => {
    e.preventDefault();
    
    // Validar campos obrigatórios
    if (!cnpjData.cnpj || !cnpjData.nome || !cnpjData.email || !cnpjData.telefone) {
      return;
    }

    // Coletar lead (simular envio)
    console.log('Coletando lead:', { ...formData, ...cnpjData });
    
    // Mostrar resultados
    setShowCnpjForm(false);
    setShowResults(true);
  };

  const handleFinish = () => {
    // Mostrar página de agradecimento
    setShowResults(false);
    setShowThankYou(true);
  };

  const handleThankYouClose = () => {
    // Redirecionar para home após agradecimento
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Olá! Gostaria de saber mais sobre os planos disponíveis.');
    const whatsappUrl = `https://wa.me/5511999999999?text=${message}`;
    window.open(whatsappUrl, '_blank');
    setShowWhatsAppPopup(false);
  };

  const getSuggestedPlans = () => {
    // Lógica simples de sugestão baseada nas respostas
    const faturamento = formData[1];
    const funcionarios = formData[2];
    
    if (faturamento === 'acima-500k' || funcionarios === 'acima-50') {
      return [
        { id: 1, nome: 'Plano Empresarial Premium', descricao: 'Ideal para empresas de grande porte' },
        { id: 2, nome: 'Plano Empresarial', descricao: 'Solução completa para empresas médias' }
      ];
    } else if (faturamento === '200k-500k' || funcionarios === '21-50') {
      return [
        { id: 2, nome: 'Plano Empresarial', descricao: 'Solução completa para empresas médias' },
        { id: 3, nome: 'Plano Básico Plus', descricao: 'Para empresas em crescimento' }
      ];
    } else {
      return [
        { id: 3, nome: 'Plano Básico Plus', descricao: 'Para empresas em crescimento' },
        { id: 4, nome: 'Plano Básico', descricao: 'Ideal para pequenas empresas e MEI' }
      ];
    }
  };

  const currentPergunta = MOCK_PERGUNTAS[currentStep];

  return (
    <div className="simulacao-enhanced-page">
      <div className="simulacao-enhanced-container">
        {/* Header */}
        <div className="simulacao-enhanced-header">
          <h1 className="simulacao-enhanced-title">Simule o Plano Ideal</h1>
          <p className="simulacao-enhanced-subtitle">
            Responda algumas perguntas e descubra qual plano é mais adequado para sua empresa
          </p>
          <p className="simulacao-enhanced-notice">
            <em>💡 As perguntas deste formulário são totalmente editáveis através do sistema de gestão. Você pode alterar, adicionar ou remover perguntas sem precisar de programadores.</em>
          </p>
        </div>

        {/* Barra de Progresso */}
        <div className="simulacao-enhanced-progress">
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="progress-dots">
            {MOCK_PERGUNTAS.map((_, index) => (
              <div
                key={index}
                className={`progress-dot ${index <= currentStep ? 'filled' : ''} ${index === currentStep ? 'active' : ''}`}
              >
                {index < currentStep && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            ))}
          </div>
          <div className="progress-text">
            Pergunta {currentStep + 1} de {totalSteps}
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="simulacao-enhanced-content">
          {showThankYou ? (
            <div className="thank-you-card fade-in">
              <div className="thank-you-icon">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="40" fill="url(#thankYouGradient)"/>
                  <path d="M25 40L35 50L55 30" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs>
                    <linearGradient id="thankYouGradient" x1="0" y1="0" x2="80" y2="80">
                      <stop stopColor="var(--brand-primary)"/>
                      <stop offset="1" stopColor="var(--brand-primary-light)"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h2 className="thank-you-title">Obrigado pela sua participação!</h2>
              <p className="thank-you-message">
                Nossa equipe entrará em contato em breve para apresentar os planos mais adequados para sua empresa.
              </p>
              <button className="btn-thank-you" onClick={handleThankYouClose}>
                Voltar ao Site
              </button>
            </div>
          ) : showCnpjForm ? (
            <div className="cnpj-form-card fade-in">
              <h2 className="cnpj-form-title">Quase lá!</h2>
              <p className="cnpj-form-subtitle">
                Para finalizar e receber os planos personalizados, preencha seus dados:
              </p>
              <form onSubmit={handleCnpjSubmit} className="cnpj-form">
                <div className="input-group">
                  <label className="label">CNPJ *</label>
                  <input
                    type="text"
                    className="input"
                    value={cnpjData.cnpj}
                    onChange={(e) => setCnpjData(prev => ({ ...prev, cnpj: e.target.value }))}
                    placeholder="00.000.000/0000-00"
                    required
                  />
                </div>
                <div className="input-group">
                  <label className="label">Nome Completo *</label>
                  <input
                    type="text"
                    className="input"
                    value={cnpjData.nome}
                    onChange={(e) => setCnpjData(prev => ({ ...prev, nome: e.target.value }))}
                    placeholder="Seu nome completo"
                    required
                  />
                </div>
                <div className="input-group">
                  <label className="label">E-mail *</label>
                  <input
                    type="email"
                    className="input"
                    value={cnpjData.email}
                    onChange={(e) => setCnpjData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="seu@email.com"
                    required
                  />
                </div>
                <div className="input-group">
                  <label className="label">Telefone *</label>
                  <input
                    type="tel"
                    className="input"
                    value={cnpjData.telefone}
                    onChange={(e) => setCnpjData(prev => ({ ...prev, telefone: e.target.value }))}
                    placeholder="(00) 00000-0000"
                    required
                  />
                </div>
                <button type="submit" className="btn-submit-cnpj">
                  Ver Meus Planos
                </button>
              </form>
            </div>
          ) : !showResults ? (
            <div className={`question-card ${isAnimating ? 'fade-out' : 'fade-in'}`}>
              <div className="question-number">
                {String(currentStep + 1).padStart(2, '0')}
              </div>
              <h2 className="question-title">{currentPergunta.pergunta}</h2>
              
              <div className="question-options">
                {currentPergunta.opcoes.map((opcao) => (
                  <button
                    key={opcao.valor}
                    className={`option-button ${formData[currentPergunta.id] === opcao.valor ? 'selected' : ''}`}
                    onClick={() => handleAnswer(currentPergunta.id, opcao.valor)}
                  >
                    <span className="option-label">{opcao.label}</span>
                    {formData[currentPergunta.id] === opcao.valor && (
                      <svg className="option-check" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="10" fill="currentColor"/>
                        <path d="M6 10L9 13L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>

              <div className="question-actions">
                {currentStep > 0 && (
                  <button className="btn-back" onClick={handleBack}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Voltar
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="results-card fade-in">
              <div className="results-icon">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="32" fill="url(#gradient)"/>
                  <path d="M20 32L28 40L44 24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="64" y2="64">
                      <stop stopColor="var(--brand-primary)"/>
                      <stop offset="1" stopColor="var(--brand-primary-light)"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h2 className="results-title">Análise Concluída!</h2>
              <p className="results-description">
                Com base nas suas respostas, identificamos os planos mais adequados para sua empresa.
              </p>
              <div className="suggested-plans">
                {getSuggestedPlans().map((plano) => (
                  <div key={plano.id} className="plan-suggestion-card">
                    <h3 className="plan-name">{plano.nome}</h3>
                    <p className="plan-description">{plano.descricao}</p>
                  </div>
                ))}
              </div>
              <div className="results-actions">
                <button className="btn-finish" onClick={handleFinish}>
                  Ver Detalhes dos Planos
                </button>
                <button 
                  className="btn-whatsapp-help" 
                  onClick={() => setShowWhatsAppPopup(true)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="currentColor"/>
                  </svg>
                  Ficou com dúvida?
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pop-up de WhatsApp */}
      {showWhatsAppPopup && (
        <div className="whatsapp-popup-overlay" onClick={() => setShowWhatsAppPopup(false)}>
          <div className="whatsapp-popup" onClick={(e) => e.stopPropagation()}>
            <button 
              className="whatsapp-popup-close"
              onClick={() => setShowWhatsAppPopup(false)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <div className="whatsapp-popup-content">
              <div className="whatsapp-popup-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="currentColor"/>
                </svg>
              </div>
              <h3 className="whatsapp-popup-title">Ficou com alguma dúvida?</h3>
              <p className="whatsapp-popup-message">
                Nosso time está aqui pra te ajudar! Fora do horário comercial, você pode falar com a Fabi, nossa assistente de I.A no WhatsApp.
              </p>
              <button className="btn-whatsapp-popup" onClick={handleWhatsAppClick}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="currentColor"/>
                </svg>
                Falar no WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimulacaoPageEnhanced;

