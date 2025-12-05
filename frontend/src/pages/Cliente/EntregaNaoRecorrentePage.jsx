import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './EntregaNaoRecorrentePage.css';

const EntregaNaoRecorrentePage = () => {
  const navigate = useNavigate();
  const [entregas, setEntregas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: ''
  });

  useEffect(() => {
    const fetchEntregas = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-8.15: Área de entrega para clientes não recorrentes
      setEntregas([
        {
          id: 1,
          titulo: 'Relatório Fiscal - Janeiro 2025',
          tipo: 'Relatório Fiscal',
          dataEntrega: '2025-01-25',
          status: 'disponivel',
          arquivos: [
            { id: 1, nome: 'relatorio_fiscal_jan_2025.pdf', tamanho: '2.5 MB' },
            { id: 2, nome: 'anexos_jan_2025.zip', tamanho: '5.1 MB' }
          ],
          descricao: 'Relatório fiscal completo do mês de janeiro de 2025'
        },
        {
          id: 2,
          titulo: 'Declaração Anual - 2024',
          tipo: 'Declaração',
          dataEntrega: '2025-01-20',
          status: 'disponivel',
          arquivos: [
            { id: 3, nome: 'declaracao_anual_2024.pdf', tamanho: '1.8 MB' }
          ],
          descricao: 'Declaração anual referente ao exercício de 2024'
        },
        {
          id: 3,
          titulo: 'Análise Tributária - Q1 2025',
          tipo: 'Análise',
          dataEntrega: '2025-01-15',
          status: 'processando',
          arquivos: [],
          descricao: 'Análise tributária do primeiro trimestre de 2025'
        }
      ]);
      
      setLoading(false);
    };

    fetchEntregas();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDownload = (arquivoId, entregaId) => {
    const entrega = entregas.find(e => e.id === entregaId);
    const arquivo = entrega?.arquivos.find(a => a.id === arquivoId);
    
    if (arquivo) {
      // Simular download
      alert(`Iniciando download de: ${arquivo.nome}`);
    }
  };

  const handleDownloadTodos = (entregaId) => {
    const entrega = entregas.find(e => e.id === entregaId);
    if (entrega && entrega.arquivos.length > 0) {
      alert(`Iniciando download de ${entrega.arquivos.length} arquivo(s)`);
    }
  };

  const entregasFiltradas = entregas.filter(entrega => {
    if (filtros.status && entrega.status !== filtros.status) return false;
    if (filtros.busca && !entrega.titulo.toLowerCase().includes(filtros.busca.toLowerCase()) &&
        !entrega.tipo.toLowerCase().includes(filtros.busca.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="entrega-nao-recorrente-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Área de Entrega</h1>
          <p className="page-subtitle">
            Visualize e baixe os arquivos entregues pela FN
          </p>
        </div>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por título, tipo..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="disponivel">Disponível</option>
              <option value="processando">Processando</option>
              <option value="entregue">Entregue</option>
            </select>
          </div>
        </div>
      </div>

      <div className="entregas-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando entregas...</p>
          </div>
        ) : entregasFiltradas.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma entrega encontrada</p>
          </div>
        ) : (
          <div className="entregas-lista">
            {entregasFiltradas.map((entrega) => (
              <div key={entrega.id} className="entrega-card">
                <div className="entrega-header">
                  <div className="entrega-info">
                    <h3 className="entrega-titulo">{entrega.titulo}</h3>
                    <div className="entrega-meta">
                      <span className="badge badge-info">{entrega.tipo}</span>
                      <span className="entrega-data">
                        Entregue em: {new Date(entrega.dataEntrega).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>
                  <div className="entrega-status">
                    <span className={`badge badge-${entrega.status === 'disponivel' ? 'success' : entrega.status === 'processando' ? 'warning' : 'info'}`}>
                      {entrega.status === 'disponivel' ? 'Disponível' :
                       entrega.status === 'processando' ? 'Processando' : 'Entregue'}
                    </span>
                  </div>
                </div>

                {entrega.descricao && (
                  <p className="entrega-descricao">{entrega.descricao}</p>
                )}

                {entrega.arquivos.length > 0 ? (
                  <div className="entrega-arquivos">
                    <div className="arquivos-header">
                      <h4 className="arquivos-titulo">Arquivos ({entrega.arquivos.length})</h4>
                      {entrega.arquivos.length > 1 && (
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleDownloadTodos(entrega.id)}
                        >
                          📥 Baixar Todos
                        </button>
                      )}
                    </div>
                    <div className="arquivos-lista">
                      {entrega.arquivos.map((arquivo) => (
                        <div key={arquivo.id} className="arquivo-item">
                          <div className="arquivo-info">
                            <span className="arquivo-icon">📄</span>
                            <div className="arquivo-detalhes">
                              <span className="arquivo-nome">{arquivo.nome}</span>
                              <span className="arquivo-tamanho">{arquivo.tamanho}</span>
                            </div>
                          </div>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleDownload(arquivo.id, entrega.id)}
                            disabled={entrega.status !== 'disponivel'}
                          >
                            📥 Baixar
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="entrega-sem-arquivos">
                    <p className="sem-arquivos-texto">
                      {entrega.status === 'processando' 
                        ? 'Arquivos estão sendo processados. Em breve estarão disponíveis.'
                        : 'Nenhum arquivo disponível para esta entrega.'}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EntregaNaoRecorrentePage;



