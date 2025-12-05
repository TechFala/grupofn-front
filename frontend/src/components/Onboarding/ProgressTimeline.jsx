import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import './ProgressTimeline.css';

// ============================================
// COMPONENTES AUXILIARES
// ============================================

const CheckIcon = ({ size = 18 }) => (
  <div
    className="flex items-center justify-center rounded-full shrink-0"
    style={{
      width: size,
      height: size,
      backgroundColor: "hsl(160, 84%, 39%)",
    }}
  >
    <Check
      className="text-white"
      style={{ width: size * 0.6, height: size * 0.6 }}
      strokeWidth={3}
    />
  </div>
);

const ProgressIcon = () => (
  <div
    className="rounded-full flex items-center justify-center"
    style={{
      width: 48,
      height: 48,
      backgroundColor: "white",
      boxShadow: "0 4px 16px rgba(30, 64, 175, 0.25)",
      animation: "slowPulse 3s ease-in-out infinite",
    }}
  >
    <img
      src="/progress-icon.webp"
      alt="Progress"
      className="w-7 h-7 object-contain"
    />
  </div>
);

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

const getMarkerColor = (index, progress) => {
  const stepProgress = (index / 6) * 100;

  if (stepProgress > progress + 5) {
    return "hsl(220, 13%, 85%)";
  }

  const colors = [
    "hsl(235, 100%, 24%)",
    "hsl(235, 90%, 28%)",
    "hsl(224, 76%, 40%)",
    "hsl(217, 91%, 50%)",
    "hsl(213, 94%, 60%)",
    "hsl(211, 96%, 72%)",
    "hsl(210, 98%, 82%)",
  ];

  return colors[Math.min(index, colors.length - 1)];
};

const getMarkerSize = (index) => {
  if (index <= 1) return 26;
  if (index <= 3) return 22;
  if (index <= 5) return 18;
  return 16;
};

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

const ProgressTimeline = ({ progresso = 0, fechamentos = [] }) => {
  const [progress, setProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Animar progresso gradualmente
  useEffect(() => {
    if (progresso === 0) {
      setProgress(0);
      return;
    }

    setIsAnimating(true);
    const duration = 2000; // 2 segundos para animar
    const startProgress = progress;
    const endProgress = progresso;
    const startTime = Date.now();
    let animationFrameId;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progressPercent = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out cubic)
      const easeOut = 1 - Math.pow(1 - progressPercent, 3);
      const currentProgress = startProgress + (endProgress - startProgress) * easeOut;
      
      setProgress(currentProgress);

      if (progressPercent < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        setProgress(endProgress); // Garantir valor final exato
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [progresso]);

  // Posições dos marcadores na barra (0-100%)
  const markerPositions = [0, 17, 33, 50, 67, 83, 100];

  // Calcular status dos fechamentos dinamicamente
  const fechamentosList = fechamentos.length > 0 
    ? fechamentos.map(f => ({
        nome: f.nome || `${f.ordem || ''}º Fechamento`,
        status: f.status || 'pendente'
      }))
    : [
        { nome: '1º Fechamento', status: 'em_andamento' },
        { nome: '2º Fechamento', status: 'finalizado' },
        { nome: '3º Fechamento', status: 'pendente' }
      ];

  const getFechamentoColor = (status) => {
    if (status === 'finalizado') return 'bg-green-500';
    if (status === 'em_andamento') return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="w-full bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-sm p-4 md:p-8 lg:p-10">
        <div className="flex flex-col xl:flex-row gap-6 lg:gap-10">
          {/* Container da Timeline */}
          <div className="flex-1 min-w-0">
            {/* === LABELS SUPERIORES === */}
            <div className="grid grid-cols-4 gap-2 mb-6 md:mb-8">
              {/* Label 1 */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-1">
                  <CheckIcon size={14} />
                  <span className="text-xs md:text-sm text-gray-800 leading-tight">
                    Reunião de implementação
                  </span>
                </div>
                <div className="ml-[7px] w-px h-4 bg-gray-200" />
              </div>

              {/* Label 2 */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-1">
                  <CheckIcon size={14} />
                  <span className="text-xs md:text-sm text-gray-800 leading-tight">
                    Alinhamento de expectativas
                  </span>
                </div>
                <div className="ml-[7px] w-px h-4 bg-gray-200" />
              </div>

              {/* Label 3 */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-1">
                  <CheckIcon size={14} />
                  <span className="text-xs md:text-sm text-gray-800 leading-tight">
                    Possíveis particularidades
                  </span>
                </div>
                <div className="ml-[7px] w-px h-4 bg-gray-200" />
              </div>

              {/* Label 6 - Treinamento */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-1">
                  <CheckIcon size={14} />
                  <span className="text-xs md:text-sm text-gray-800 leading-tight">
                    Treinamento sistema
                  </span>
                </div>
                <div className="ml-[7px] w-px h-4 bg-gray-200" />
              </div>
            </div>

            {/* === BARRA DE PROGRESSO === */}
            <div className="relative h-3 mx-2" style={{ width: "96%" }}>
              {/* Trilho de fundo */}
              <div className="absolute inset-0 rounded-full bg-gray-200" />

              {/* Barra preenchida */}
              <div
                className="absolute left-0 top-0 h-full rounded-full"
                style={{
                  width: `${Math.min(progress, 100)}%`,
                  background: `linear-gradient(90deg, 
                    hsl(235, 100%, 24%) 0%, 
                    hsl(224, 76%, 40%) 30%, 
                    hsl(217, 91%, 50%) 60%, 
                    hsl(211, 96%, 78%) 100%)`,
                  boxShadow: "0 2px 8px rgba(30, 64, 175, 0.2)",
                  transition: "width 0.1s linear",
                }}
              />

              {/* Marcadores circulares */}
              {markerPositions.map((pos, index) => {
                const size = getMarkerSize(index);
                const color = getMarkerColor(index, progress);

                return (
                  <div
                    key={index}
                    className="absolute top-1/2 rounded-full transition-all duration-300"
                    style={{
                      left: `${pos}%`,
                      transform: "translate(-50%, -50%)",
                      width: size,
                      height: size,
                      backgroundColor: color,
                      boxShadow:
                        pos <= progress
                          ? "0 2px 6px rgba(30, 64, 175, 0.25)"
                          : "none",
                    }}
                  />
                );
              })}

              {/* Ícone de Progresso */}
              <div
                className="absolute top-1/2 z-10"
                style={{
                  left: `${Math.min(progress, 100)}%`,
                  transform: "translate(-50%, -50%)",
                  transition: "left 0.1s linear",
                }}
              >
                <ProgressIcon />
              </div>
            </div>

            {/* === LABELS INFERIORES === */}
            <div className="grid grid-cols-3 gap-4 mt-6 md:mt-8 pl-2">
              {/* Label 4 - Inteligência tributária */}
              <div className="flex flex-col">
                <div className="w-px h-3 bg-gray-200 ml-[7px] mb-1" />
                <div className="flex items-center gap-1.5">
                  <CheckIcon size={14} />
                  <span className="text-xs md:text-sm text-gray-800 leading-tight">
                    Inteligência tributária
                  </span>
                </div>
              </div>

              {/* Label 5 - Parametrização */}
              <div className="flex flex-col">
                <div className="w-px h-3 bg-gray-200 ml-[7px] mb-1" />
                <div className="flex items-center gap-1.5">
                  <CheckIcon size={14} />
                  <span className="text-xs md:text-sm text-gray-800 leading-tight">
                    Parametrização do sistema
                  </span>
                </div>
              </div>

              {/* Label 7 - Reunião de alinhamento */}
              <div className="flex flex-col">
                <div className="w-px h-3 bg-gray-200 ml-[7px] mb-1" />
                <div className="flex items-start gap-1.5">
                  <CheckIcon size={14} />
                  <div className="flex flex-col">
                    <span className="text-xs md:text-sm text-gray-800 leading-tight">
                      Reunião de alinhamento +
                    </span>
                    <span className="text-xs md:text-sm text-gray-800 leading-tight">
                      Pesquisa de satisfação
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* === CARD FECHAMENTOS === */}
          <div
            className="xl:w-48 bg-white rounded-xl p-5 self-start shrink-0"
            style={{
              boxShadow: "0 2px 12px rgba(0, 0, 0, 0.08)",
              border: "1px solid hsl(220, 13%, 93%)",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <span className="text-sm font-semibold text-gray-800">
                Fechamentos
              </span>
            </div>

            <div className="text-4xl font-extrabold leading-none mb-4 tracking-tight text-gray-900">
              {Math.round(progress)}%
            </div>

            <div className="flex flex-col gap-2.5">
              {fechamentosList.map((fechamento, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getFechamentoColor(fechamento.status)} flex items-center justify-center`}>
                    {fechamento.status === 'finalizado' && (
                      <Check className="w-2 h-2 text-white" strokeWidth={3} />
                    )}
                  </div>
                  <span className="text-sm text-gray-500">{fechamento.nome}</span>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="text-sm font-medium mt-4 inline-block hover:underline text-blue-600"
            >
              Ver mais
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTimeline;
