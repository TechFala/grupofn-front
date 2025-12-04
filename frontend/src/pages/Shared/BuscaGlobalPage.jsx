import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './BuscaGlobalPage.css';

const BuscaGlobalPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [busca, setBusca] = useState(searchParams.get('q') || '');
  const [resultados, setResultados] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filtroTipo, setFiltroTipo] = useState('todos');

  useEffect(() => {
    if (busca) {
      handleBuscar();
    }
  }, [filtroTipo]);

  const handleBuscar = async () => {
    if (!busca.trim()) return;

    setLoading(true);
    setSearchParams({ q: busca });
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Busca global em todas as entidades
    setResultados({
      clientes: [
        {
          id: 1,
          nome: 'João Silva',
          email: 'joao@example.com',
          tipo: 'cliente'
        }
      ],
      prospects: [
        {
          id: 1,
          nome: 'Maria Santos',
          email: 'maria@example.com',
          tipo: 'prospect'
        }
      ],
      empresas: [
        {
          id: 1,
          razaoSocial: 'Empresa Exemplo',
          cnpj: '12.345.678/0001-90',
          tipo: 'empresa'
        }
      ],
      usuarios: [
        {
          id: 1,
          nome: 'Carlos Oliveira',
          email: 'carlos@example.com',
          tipo: 'usuario'
        }
      ]
    });
    
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleBuscar();
  };

  const resultadosFiltrados = resultados ? {
    clientes: filtroTipo === 'todos' || filtroTipo === 'clientes' ? resultados.clientes : [],
    prospects: filtroTipo === 'todos' || filtroTipo === 'prospects' ? resultados.prospects : [],
    empresas: filtroTipo === 'todos' || filtroTipo === 'empresas' ? resultados.empresas : [],
    usuarios: filtroTipo === 'todos' || filtroTipo === 'usuarios' ? resultados.usuarios : []
  } : null;

  const totalResultados = resultadosFiltrados ? 
    resultadosFiltrados.clientes.length +
    resultadosFiltrados.prospects.length +
    resultadosFiltrados.empresas.length +
    resultadosFiltrados.usuarios.length : 0;

  const handleItemClick = (item) => {
    const rotas = {
      cliente: `/admin/clientes/${item.id}`,
      prospect: `/admin/prospects/${item.id}`,
      empresa: `/admin/empresas/${item.id}`,
      usuario: `/admin/usuarios/${item.id}`
    };
    
    navigate(rotas[item.tipo] || '#');
  };

  return (
    <div className="busca-global-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Busca Global</h1>
          <p className="page-subtitle">
            Pesquise em clientes, prospects, empresas e usuários
          </p>
        </div>
      </div>

      <div className="busca-container">
        <form onSubmit={handleSubmit} className="busca-form">
          <div className="busca-input-group">
            <input
              type="text"
              className="input busca-input"
              placeholder="Digite sua busca..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn btn-primary">
              🔍 Buscar
            </button>
          </div>
        </form>

        {resultados && (
          <div className="filtros-tipo">
            <button
              className={`filtro-tipo-btn ${filtroTipo === 'todos' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('todos')}
            >
              Todos ({totalResultados})
            </button>
            <button
              className={`filtro-tipo-btn ${filtroTipo === 'clientes' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('clientes')}
            >
              Clientes ({resultadosFiltrados.clientes.length})
            </button>
            <button
              className={`filtro-tipo-btn ${filtroTipo === 'prospects' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('prospects')}
            >
              Prospects ({resultadosFiltrados.prospects.length})
            </button>
            <button
              className={`filtro-tipo-btn ${filtroTipo === 'empresas' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('empresas')}
            >
              Empresas ({resultadosFiltrados.empresas.length})
            </button>
            <button
              className={`filtro-tipo-btn ${filtroTipo === 'usuarios' ? 'active' : ''}`}
              onClick={() => setFiltroTipo('usuarios')}
            >
              Usuários ({resultadosFiltrados.usuarios.length})
            </button>
          </div>
        )}
      </div>

      {loading && (
        <div className="loading-container">
          <div className="loading"></div>
          <p>Buscando...</p>
        </div>
      )}

      {resultados && !loading && (
        <div className="resultados-container">
          {totalResultados === 0 ? (
            <div className="empty-state">
              <p>Nenhum resultado encontrado para "{busca}"</p>
            </div>
          ) : (
            <>
              {resultadosFiltrados.clientes.length > 0 && (
                <div className="resultados-section">
                  <h2 className="section-title">
                    👤 Clientes ({resultadosFiltrados.clientes.length})
                  </h2>
                  <div className="resultados-list">
                    {resultadosFiltrados.clientes.map((item) => (
                      <div
                        key={item.id}
                        className="resultado-item"
                        onClick={() => handleItemClick(item)}
                      >
                        <div className="resultado-icon">👤</div>
                        <div className="resultado-content">
                          <h3 className="resultado-titulo">{item.nome}</h3>
                          <p className="resultado-subtitulo">{item.email}</p>
                        </div>
                        <div className="resultado-arrow">→</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {resultadosFiltrados.prospects.length > 0 && (
                <div className="resultados-section">
                  <h2 className="section-title">
                    📋 Prospects ({resultadosFiltrados.prospects.length})
                  </h2>
                  <div className="resultados-list">
                    {resultadosFiltrados.prospects.map((item) => (
                      <div
                        key={item.id}
                        className="resultado-item"
                        onClick={() => handleItemClick(item)}
                      >
                        <div className="resultado-icon">📋</div>
                        <div className="resultado-content">
                          <h3 className="resultado-titulo">{item.nome}</h3>
                          <p className="resultado-subtitulo">{item.email}</p>
                        </div>
                        <div className="resultado-arrow">→</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {resultadosFiltrados.empresas.length > 0 && (
                <div className="resultados-section">
                  <h2 className="section-title">
                    🏢 Empresas ({resultadosFiltrados.empresas.length})
                  </h2>
                  <div className="resultados-list">
                    {resultadosFiltrados.empresas.map((item) => (
                      <div
                        key={item.id}
                        className="resultado-item"
                        onClick={() => handleItemClick(item)}
                      >
                        <div className="resultado-icon">🏢</div>
                        <div className="resultado-content">
                          <h3 className="resultado-titulo">{item.razaoSocial}</h3>
                          <p className="resultado-subtitulo">CNPJ: {item.cnpj}</p>
                        </div>
                        <div className="resultado-arrow">→</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {resultadosFiltrados.usuarios.length > 0 && (
                <div className="resultados-section">
                  <h2 className="section-title">
                    👥 Usuários ({resultadosFiltrados.usuarios.length})
                  </h2>
                  <div className="resultados-list">
                    {resultadosFiltrados.usuarios.map((item) => (
                      <div
                        key={item.id}
                        className="resultado-item"
                        onClick={() => handleItemClick(item)}
                      >
                        <div className="resultado-icon">👥</div>
                        <div className="resultado-content">
                          <h3 className="resultado-titulo">{item.nome}</h3>
                          <p className="resultado-subtitulo">{item.email}</p>
                        </div>
                        <div className="resultado-arrow">→</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {!resultados && !loading && (
        <div className="empty-state-inicial">
          <div className="empty-icon">🔍</div>
          <p className="empty-text">
            Digite sua busca acima para encontrar clientes, prospects, empresas e usuários
          </p>
        </div>
      )}
    </div>
  );
};

export default BuscaGlobalPage;
