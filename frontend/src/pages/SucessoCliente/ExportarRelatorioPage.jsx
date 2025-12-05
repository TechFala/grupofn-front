import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ExportarRelatorioPage.css';

const ExportarRelatorioPage = () => {
  const navigate = useNavigate();
  const [empresas, setEmpresas] = useState([]);
  const [empresasSelecionadas, setEmpresasSelecionadas] = useState([]);
  const [camposDisponiveis, setCamposDisponiveis] = useState([]);
  const [camposSelecionados, setCamposSelecionados] = useState([]);
  const [incluirRelacionamento, setIncluirRelacionamento] = useState(true);
  const [loading, setLoading] = useState(true);
  const [exportando, setExportando] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CS-5: Exportação de relatório
      setEmpresas([
        {
          id: 1,
          razaoSocial: 'Empresa Exemplo 1',
          cnpj: '12.345.678/0001-90',
          cliente: 'Maria Santos'
        },
        {
          id: 2,
          razaoSocial: 'Empresa Exemplo 2',
          cnpj: '98.765.432/0001-10',
          cliente: 'João Silva'
        }
      ]);
      
      setCamposDisponiveis([
        { id: 'razao_social', nome: 'Razão Social', categoria: 'Dados Básicos' },
        { id: 'cnpj', nome: 'CNPJ', categoria: 'Dados Básicos' },
        { id: 'cliente', nome: 'Cliente', categoria: 'Dados Básicos' },
        { id: 'tipo_contrato', nome: 'Tipo de Contrato', categoria: 'Contrato' },
        { id: 'regime_tributario', nome: 'Regime Tributário', categoria: 'Tributário' },
        { id: 'cnae', nome: 'CNAE', categoria: 'Tributário' },
        { id: 'data_inicio', nome: 'Data de Início', categoria: 'Datas' },
        { id: 'status', nome: 'Status', categoria: 'Status' },
        { id: 'grupo', nome: 'Grupo', categoria: 'Relacionamento' },
        { id: 'dados_saida', nome: 'Dados da Saída', categoria: 'Relacionamento' },
        { id: 'observacoes', nome: 'Observações', categoria: 'Relacionamento' }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleToggleEmpresa = (empresaId) => {
    setEmpresasSelecionadas(prev =>
      prev.includes(empresaId)
        ? prev.filter(id => id !== empresaId)
        : [...prev, empresaId]
    );
  };

  const handleToggleCampo = (campoId) => {
    setCamposSelecionados(prev =>
      prev.includes(campoId)
        ? prev.filter(id => id !== campoId)
        : [...prev, campoId]
    );
  };

  const handleSelecionarTodos = () => {
    setEmpresasSelecionadas(empresas.map(e => e.id));
  };

  const handleSelecionarTodosCampos = () => {
    setCamposSelecionados(camposDisponiveis.map(c => c.id));
  };

  const handleExportar = async () => {
    if (empresasSelecionadas.length === 0) {
      alert('Selecione pelo menos uma empresa');
      return;
    }

    if (camposSelecionados.length === 0) {
      alert('Selecione pelo menos um campo');
      return;
    }

    setExportando(true);
    
    try {
      // CS-5: Exportar em .xlsx
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Relatório exportado com sucesso!');
      navigate('/sucesso-cliente/empresas');
    } catch (error) {
      alert('Erro ao exportar relatório. Tente novamente.');
    } finally {
      setExportando(false);
    }
  };

  const camposPorCategoria = camposDisponiveis.reduce((acc, campo) => {
    if (!acc[campo.categoria]) {
      acc[campo.categoria] = [];
    }
    acc[campo.categoria].push(campo);
    return acc;
  }, {});

  return (
    <div className="exportar-relatorio-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/sucesso-cliente/empresas')}
            >
              Empresas
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Exportar Relatório</span>
          </div>
          <h1 className="page-title">Exportar Relatório</h1>
          <p className="page-subtitle">
            Selecione empresas e campos para exportação
          </p>
        </div>
      </div>

      <div className="exportar-layout">
        {/* Seleção de Empresas */}
        <div className="selecao-section">
          <div className="section-header">
            <h2 className="section-title">
              Empresas ({empresasSelecionadas.length} selecionadas)
            </h2>
            <button
              className="btn btn-ghost btn-sm"
              onClick={handleSelecionarTodos}
            >
              Selecionar Todas
            </button>
          </div>
          <div className="empresas-lista">
            {loading ? (
              <div className="loading-container">
                <div className="loading"></div>
                <p>Carregando empresas...</p>
              </div>
            ) : (
              empresas.map(empresa => (
                <label
                  key={empresa.id}
                  className={`empresa-item ${empresasSelecionadas.includes(empresa.id) ? 'selecionada' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={empresasSelecionadas.includes(empresa.id)}
                    onChange={() => handleToggleEmpresa(empresa.id)}
                  />
                  <div className="empresa-info">
                    <h3 className="empresa-razao">{empresa.razaoSocial}</h3>
                    <p className="empresa-cnpj">{empresa.cnpj}</p>
                    <p className="empresa-cliente">Cliente: {empresa.cliente}</p>
                  </div>
                </label>
              ))
            )}
          </div>
        </div>

        {/* Seleção de Campos */}
        <div className="campos-section">
          <div className="section-header">
            <h2 className="section-title">
              Campos ({camposSelecionados.length} selecionados)
            </h2>
            <button
              className="btn btn-ghost btn-sm"
              onClick={handleSelecionarTodosCampos}
            >
              Selecionar Todos
            </button>
          </div>
          <div className="campos-lista">
            {Object.entries(camposPorCategoria).map(([categoria, campos]) => (
              <div key={categoria} className="categoria-campos">
                <h3 className="categoria-titulo">{categoria}</h3>
                <div className="campos-grid">
                  {campos.map(campo => (
                    <label
                      key={campo.id}
                      className={`campo-item ${camposSelecionados.includes(campo.id) ? 'selecionado' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={camposSelecionados.includes(campo.id)}
                        onChange={() => handleToggleCampo(campo.id)}
                      />
                      <span>{campo.nome}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Opções Adicionais */}
      <div className="opcoes-card">
        <h2 className="card-title">Opções Adicionais</h2>
        <div className="opcao-item">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={incluirRelacionamento}
              onChange={(e) => setIncluirRelacionamento(e.target.checked)}
            />
            <span>Incluir informações de relacionamento</span>
          </label>
          <p className="opcao-descricao">
            Inclui campos de Grupo, Dados da Saída e Observações
          </p>
        </div>
      </div>

      {/* Ações */}
      <div className="acoes-card">
        <div className="acoes-buttons">
          <button
            className="btn btn-ghost"
            onClick={() => navigate('/sucesso-cliente/empresas')}
            disabled={exportando}
          >
            Cancelar
          </button>
          <button
            className="btn btn-primary"
            onClick={handleExportar}
            disabled={exportando || empresasSelecionadas.length === 0 || camposSelecionados.length === 0}
          >
            {exportando ? (
              <>
                <span className="loading"></span>
                Exportando...
              </>
            ) : (
              '📥 Exportar .xlsx'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportarRelatorioPage;



