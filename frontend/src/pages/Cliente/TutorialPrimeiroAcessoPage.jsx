import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TutorialPrimeiroAcessoPage.css';

const TutorialPrimeiroAcessoPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [showTutorial, setShowTutorial] = useState(true);

  // CL-1: Tutorial de primeiro acesso com mascote
  const steps = [
    {
      titulo: 'Bem-vindo à Plataforma FN!',
      descricao: 'Vamos te ajudar a conhecer todas as funcionalidades da plataforma.',
      funcionalidade: 'Dashboard',
      icone: '📊',
      posicao: 'center'
    },
    {
      titulo: 'Onboarding',
      descricao: 'Acompanhe o progresso do seu onboarding e envie os documentos necessários.',
      funcionalidade: 'Onboarding',
      icone: '📋',
      posicao: 'top-left'
    },
    {
      titulo: 'Upload de Documentos',
      descricao: 'Envie seus documentos de forma rápida e organizada.',
      funcionalidade: 'Upload',
      icone: '📤',
      posicao: 'top-right'
    },
    {
      titulo: 'Treinamentos',
      descricao: 'Acesse vídeos e artigos para aprender mais sobre gestão contábil.',
      funcionalidade: 'Treinamentos',
      icone: '🎓',
      posicao: 'bottom-left'
    },
    {
      titulo: 'Nossos Serviços',
      descricao: 'Conheça todos os serviços disponíveis do Grupo FN.',
      funcionalidade: 'Serviços',
      icone: '💼',
      posicao: 'bottom-right'
    },
    {
      titulo: 'Contato com CS',
      descricao: 'Entre em contato com seu CS responsável sempre que precisar.',
      funcionalidade: 'Contato',
      icone: '💬',
      posicao: 'center'
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleSkip = () => {
    handleFinish();
  };

  const handleFinish = () => {
    setShowTutorial(false);
    // Salvar que o tutorial foi visto
    localStorage.setItem('tutorial_visto', 'true');
    navigate('/cliente/dashboard');
  };

  if (!showTutorial) {
    return null;
  }

  const currentStep = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="tutorial-page">
      <div className="tutorial-overlay" />
      
      <div className={`tutorial-content tutorial-${currentStep.posicao}`}>
        <div className="tutorial-mascote">
          <div className="mascote-avatar">🦊</div>
          <div className="mascote-bubble">
            <p className="bubble-text">{currentStep.descricao}</p>
          </div>
        </div>

        <div className="tutorial-card">
          <div className="tutorial-header">
            <div className="tutorial-icon">{currentStep.icone}</div>
            <h2 className="tutorial-titulo">{currentStep.titulo}</h2>
          </div>
          
          <div className="tutorial-body">
            <p className="tutorial-descricao">{currentStep.descricao}</p>
            <div className="tutorial-funcionalidade">
              <span className="funcionalidade-badge">
                {currentStep.funcionalidade}
              </span>
            </div>
          </div>

          <div className="tutorial-progress">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="progress-text">
              {step + 1} de {steps.length}
            </span>
          </div>

          <div className="tutorial-actions">
            <button
              className="btn btn-ghost"
              onClick={handleSkip}
            >
              Pular Tutorial
            </button>
            <div className="tutorial-nav">
              <button
                className="btn btn-ghost"
                onClick={handlePrevious}
                disabled={step === 0}
              >
                ← Anterior
              </button>
              <button
                className="btn btn-primary"
                onClick={handleNext}
              >
                {step === steps.length - 1 ? 'Finalizar' : 'Próximo →'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="tutorial-steps-indicator">
        {steps.map((_, index) => (
          <div
            key={index}
            className={`step-dot ${index === step ? 'active' : index < step ? 'completed' : ''}`}
            onClick={() => setStep(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default TutorialPrimeiroAcessoPage;
