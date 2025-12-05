import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usuariosService } from '../../services/api';
import api from '../../services/api';
import './UsuariosListPage.css';

const UsuariosListPage = () => {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    setor: '',
    status: 'ativo',
    permissao: ''
  });

  useEffect(() => {
    const fetchUsuarios = async () => {
      setLoading(true);
      try {
        // Adm-6: Filtrar por setor, status e permissões
        const filter = {};
        
        if (filtros.status && filtros.status !== 'todos') {
          filter.status = { _eq: filtros.status };
        }
        
        // Filtrar por role (setor/permissão)
        if (filtros.setor) {
          // Buscar role por nome
          const rolesRes = await api.get('/roles', {
            params: {
              filter: { name: { _eq: filtros.setor } },
              fields: ['id']
            }
          });
          if (rolesRes.data.data && rolesRes.data.data.length > 0) {
            filter.role = { _eq: rolesRes.data.data[0].id };
          }
        }
        
        if (filtros.permissao) {
          // Se já não filtrou por setor, buscar role por nome
          if (!filtros.setor) {
            const rolesRes = await api.get('/roles', {
              params: {
                filter: { name: { _eq: filtros.permissao } },
                fields: ['id']
              }
            });
            if (rolesRes.data.data && rolesRes.data.data.length > 0) {
              filter.role = { _eq: rolesRes.data.data[0].id };
            }
          }
        }
        
        const response = await usuariosService.listar({
          fields: ['id', 'first_name', 'last_name', 'email', 'role.id', 'role.name', 'status'],
          filter: Object.keys(filter).length > 0 ? filter : undefined
        });
        
        let usuariosData = response.data.data || [];
        
        // Filtrar por busca (nome ou email) no frontend
        if (filtros.busca) {
          const buscaLower = filtros.busca.toLowerCase();
          usuariosData = usuariosData.filter(u => {
            const nome = `${u.first_name || ''} ${u.last_name || ''}`.trim().toLowerCase();
            const email = (u.email || '').toLowerCase();
            return nome.includes(buscaLower) || email.includes(buscaLower);
          });
        }
        
        setUsuarios(usuariosData.map(u => ({
          id: u.id,
          nome: `${u.first_name || ''} ${u.last_name || ''}`.trim() || u.email,
          setor: u.role?.name || 'N/A',
          email: u.email,
          permissoes: u.role ? [u.role.name] : [],
          status: u.status || 'ativo'
        })));
      } catch (error) {
        console.error('Erro ao carregar usuários:', error);
        setUsuarios([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsuarios();
  }, [filtros.status, filtros.setor, filtros.permissao, filtros.busca]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNovoUsuario = () => {
    navigate('/admin/usuarios/novo');
  };

  const handleEditarUsuario = (id) => {
    navigate(`/admin/usuarios/${id}/editar`);
  };

  const handleVerDetalhes = (id) => {
    navigate(`/admin/usuarios/${id}`);
  };

  return (
    <div className="usuarios-list-page page-base">
      <div className="page-header">
        <div>
          <h1 className="page-title">Usuários</h1>
          <p className="page-subtitle">
            Gerencie todos os usuários do sistema
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovoUsuario}>
          + Novo Usuário
        </button>
      </div>

      {/* Filtros */}
      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por nome, e-mail..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          
          <div className="input-group">
            <select
              className="input"
              value={filtros.setor}
              onChange={(e) => handleFiltroChange('setor', e.target.value)}
            >
              <option value="">Todos os setores</option>
              <option value="comercial">Comercial</option>
              <option value="gestao">Gestão</option>
              <option value="suporte">Suporte</option>
              <option value="administracao">Administração</option>
            </select>
          </div>
          
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="ativo">Ativos</option>
              <option value="inativo">Inativos</option>
              <option value="todos">Todos</option>
            </select>
          </div>
          
          <div className="input-group">
            <select
              className="input"
              value={filtros.permissao}
              onChange={(e) => handleFiltroChange('permissao', e.target.value)}
            >
              <option value="">Todas as permissões</option>
              <option value="admin">Administrador</option>
              <option value="gestao">Gestão</option>
              <option value="comercial">Comercial</option>
              <option value="supervisor">Supervisor</option>
              <option value="cs">Sucesso do Cliente</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando usuários...</p>
          </div>
        ) : usuarios.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum usuário encontrado</p>
            <button className="btn btn-primary" onClick={handleNovoUsuario}>
              Criar primeiro usuário
            </button>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {usuarios.length} usuário(s) encontrado(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Setor</th>
                    <th>E-mail</th>
                    <th>Permissões</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((usuario) => (
                    <tr key={usuario.id}>
                      <td>
                        <Link 
                          to={`/admin/usuarios/${usuario.id}`}
                          className="table-link"
                        >
                          {usuario.nome}
                        </Link>
                      </td>
                      <td>{usuario.setor}</td>
                      <td>{usuario.email}</td>
                      <td>
                        <div className="permissoes-list">
                          {usuario.permissoes.map((perm, idx) => (
                            <span key={idx} className="badge badge-info">
                              {perm}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${usuario.status === 'ativo' ? 'badge-success' : 'badge-error'}`}>
                          {usuario.status}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleVerDetalhes(usuario.id)}
                            title="Ver detalhes"
                          >
                            Ver
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleEditarUsuario(usuario.id)}
                            title="Editar"
                          >
                            Editar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UsuariosListPage;


