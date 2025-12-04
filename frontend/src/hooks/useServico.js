import { useState, useEffect } from 'react';
import { servicosService, configuracoesService } from '../services/api';

export const useServico = (url) => {
  const [servico, setServico] = useState(null);
  const [whatsapp, setWhatsapp] = useState('5511999999999');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServico = async () => {
      setLoading(true);
      setError(null);
      try {
        // Buscar serviço pela URL
        const servicoRes = await servicosService.listar({
          filter: { url: { _eq: url } },
          limit: 1
        });

        // Buscar WhatsApp das configurações
        const configRes = await configuracoesService.obter();
        if (configRes.data.data) {
          setWhatsapp(configRes.data.data.whatsapp_suporte || '5511999999999');
        }

        if (servicoRes.data.data && servicoRes.data.data.length > 0) {
          setServico(servicoRes.data.data[0]);
        } else {
          setError('Serviço não encontrado');
        }
      } catch (err) {
        console.error('Erro ao carregar serviço:', err);
        setError('Erro ao carregar serviço');
      } finally {
        setLoading(false);
      }
    };

    if (url) {
      fetchServico();
    } else {
      setLoading(false);
    }
  }, [url]);

  const getWhatsAppUrl = (numero) => {
    const numeroLimpo = numero.replace(/\D/g, '');
    return `https://wa.me/${numeroLimpo}`;
  };

  return { servico, whatsapp, loading, error, getWhatsAppUrl };
};

