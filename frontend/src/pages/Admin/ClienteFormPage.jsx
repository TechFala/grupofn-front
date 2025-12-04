import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { clientesService, empresasService } from '../../services/api';
import './ClienteFormPage.css';

const ClienteFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    cpf: '',
    telefone: '',
    logradouro: '',
    uf: '',
    cep: '',
    cnpjs: [],
    tipo_contrato: '',
    excecaoSimulacao: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [empresasDisponiveis, setEmpresasDisponiveis] = useState([]);
  const [buscaCnpj, setBuscaCnpj] = useState('');

  const tiposContrato = [
    { value: 'Digital', label: 'Digital' },
    { value: 'Premium', label: 'Premium' },
    { value: 'Standard', label: 'Standard' }
  ];

  const ufs = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
    'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
    'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ];

  useEffect(() => {
    const fetchData = async () => {
      // Carregar empresas disponíveis
      try {
        const empresasResponse = await empresasService.listar({
          fields: ['id', 'cnpj', 'razao_social']
        });
        setEmpresasDisponiveis(empresasResponse.data.data || []);
      } catch (error) {
        console.error('Erro ao carregar empresas:', error);
      }
      
      if (isEdit) {
        setLoading(true);
        try {
          const response = await clientesService.obter(id);
          const clienteData = response.data.data;
          
          // Buscar empresas vinculadas
          const empresasVinculadas = await empresasService.listar({
            filter: { cliente_id: { _eq: parseInt(id) } },
            fields: ['id', 'cnpj', 'razao_social']
          });
          
          setFormData({
            nome: clienteData.nome || '',
            email: clienteData.email || '',
            cpf: clienteData.cpf || '',
            telefone: clienteData.telefone || '',
            logradouro: clienteData.logradouro || '',
            uf: clienteData.uf || '',
            cep: clienteData.cep || '',
            cnpjs: empresasVinculadas.data.data || [],
            tipo_contrato: clienteData.tipo_contrato || '',
            excecaoSimulacao: false
          });
        } catch (error) {
          console.error('Erro ao carregar cliente:', error);
          alert('Erro ao carregar cliente');
        } finally {
          setLoading(false);
        }
      }
    };
    
    fetchData();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleAdicionarCnpj = (empresa) => {
    if (!formData.cnpjs.find(c => c.id === empresa.id)) {
      setFormData(prev => ({
        ...prev,
        cnpjs: [...prev.cnpjs, { id: empresa.id, cnpj: empresa.cnpj, razao_social: empresa.razao_social }]
      }));
    }
    setBuscaCnpj('');
  };

  const handleRemoverCnpj = (empresaId) => {
    setFormData(prev => ({
      ...prev,
      cnpjs: prev.cnpjs.filter(c => c.id !== empresaId)
    }));
  };

  const empresasFiltradas = empresasDisponiveis.filter(empresa =>
    empresa.cnpj?.includes(buscaCnpj) ||
    empresa.razao_social?.toLowerCase().includes(buscaCnpj.toLowerCase())
  ).filter(empresa => !formData.cnpjs.find(c => c.id === empresa.id));

  const validate = () => {
    const newErrors = {};
    
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    
    if (!formData.tipo_contrato) {
      newErrors.tipo_contrato = 'Tipo de contrato é obrigatório';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    setSaving(true);
    
    try {
      const dataToSave = {
        nome: formData.nome,
        email: formData.email,
        cpf: formData.cpf || null,
        telefone: formData.telefone || null,
        logradouro: formData.logradouro || null,
        uf: formData.uf || null,
        cep: formData.cep || null,
        tipo_contrato: formData.tipo_contrato,
        status: 'ativo'
      };
      
      if (isEdit) {
        await clientesService.atualizar(id, dataToSave);
        // Atualizar empresas vinculadas
        if (formData.cnpjs.length > 0) {
          for (const empresa of formData.cnpjs) {
            await empresasService.atualizar(empresa.id, { cliente_id: parseInt(id) });
          }
        }
      } else {
        const response = await clientesService.criar(dataToSave);
        const clienteId = response.data.data.id;
        // Vincular empresas
        if (formData.cnpjs.length > 0) {
          for (const empresa of formData.cnpjs) {
            await empresasService.atualizar(empresa.id, { cliente_id: clienteId });
          }
        }
      }
      navigate('/admin/clientes');
    } catch (error) {
      console.error('Erro ao salvar cliente:', error);
      setErrors({ submit: 'Erro ao salvar cliente. ' + (error.response?.data?.errors?.[0]?.message || error.message) });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('Deseja cancelar? As alterações não salvas serão perdidas.')) {
      navigate('/admin/clientes');
    }
  };

  if (loading) {
    return (
      <div className="cliente-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando cliente...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cliente-form-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isEdit ? 'Editar Cliente' : 'Novo Cliente'}
          </h1>
          <p className="page-subtitle">
            {isEdit ? 'Edite as informações do cliente' : 'Preencha os dados para criar um novo cliente'}
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="cliente-form">
          <div className="form-section">
            <h3 className="form-section-title">Informações Pessoais</h3>
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="nome" className="label">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  className={`input ${errors.nome ? 'input-error' : ''}`}
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Digite o nome completo"
                  required
                  disabled={saving}
                />
                {errors.nome && (
                  <span className="error-message">{errors.nome}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="email" className="label">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`input ${errors.email ? 'input-error' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="cliente@email.com"
                  required
                  disabled={saving}
                />
                {errors.email && (
                  <span className="error-message">{errors.email}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="cpf" className="label">
                  CPF
                </label>
                <input
                  type="text"
                  id="cpf"
                  name="cpf"
                  className="input"
                  value={formData.cpf}
                  onChange={handleChange}
                  placeholder="000.000.000-00"
                  disabled={saving}
                />
              </div>

              <div className="input-group">
                <label htmlFor="telefone" className="label">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  className="input"
                  value={formData.telefone}
                  onChange={handleChange}
                  placeholder="(00) 00000-0000"
                  disabled={saving}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Endereço</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="logradouro" className="label">
                  Logradouro
                </label>
                <input
                  type="text"
                  id="logradouro"
                  name="logradouro"
                  className="input"
                  value={formData.logradouro}
                  onChange={handleChange}
                  placeholder="Rua, Avenida, etc."
                  disabled={saving}
                />
              </div>

              <div className="input-group">
                <label htmlFor="uf" className="label">
                  UF
                </label>
                <select
                  id="uf"
                  name="uf"
                  className="input"
                  value={formData.uf}
                  onChange={handleChange}
                  disabled={saving}
                >
                  <option value="">Selecione</option>
                  {ufs.map(uf => (
                    <option key={uf} value={uf}>{uf}</option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label htmlFor="cep" className="label">
                  CEP
                </label>
                <input
                  type="text"
                  id="cep"
                  name="cep"
                  className="input"
                  value={formData.cep}
                  onChange={handleChange}
                  placeholder="00000-000"
                  disabled={saving}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Empresas e Contrato</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label className="label">
                  CNPJs Vinculados
                </label>
                <div className="cnpj-selector">
                  <input
                    type="text"
                    className="input"
                    placeholder="Buscar empresa por CNPJ ou razão social..."
                    value={buscaCnpj}
                    onChange={(e) => setBuscaCnpj(e.target.value)}
                    disabled={saving}
                  />
                  {buscaCnpj && empresasFiltradas.length > 0 && (
                    <div className="cnpj-dropdown">
                      {empresasFiltradas.slice(0, 5).map(empresa => (
                        <button
                          key={empresa.id}
                          type="button"
                          className="cnpj-option"
                          onClick={() => handleAdicionarCnpj(empresa)}
                        >
                          <div>
                            <strong>{empresa.razao_social}</strong>
                            <span className="cnpj-cnpj">{empresa.cnpj}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="cnpjs-selecionados">
                  {formData.cnpjs.map(empresa => (
                    <div key={empresa.id} className="cnpj-badge">
                      <span>{empresa.razao_social} - {empresa.cnpj}</span>
                      <button
                        type="button"
                        className="cnpj-remove"
                        onClick={() => handleRemoverCnpj(empresa.id)}
                        disabled={saving}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="tipo_contrato" className="label">
                  Tipo de Contrato *
                </label>
                <select
                  id="tipo_contrato"
                  name="tipo_contrato"
                  className={`input ${errors.tipo_contrato ? 'input-error' : ''}`}
                  value={formData.tipo_contrato}
                  onChange={handleChange}
                  required
                  disabled={saving}
                >
                  <option value="">Selecione</option>
                  {tiposContrato.map(tipo => (
                    <option key={tipo.value} value={tipo.value}>
                      {tipo.label}
                    </option>
                  ))}
                </select>
                {errors.tipo_contrato && (
                  <span className="error-message">{errors.tipo_contrato}</span>
                )}
              </div>

              <div className="input-group full-width">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="excecaoSimulacao"
                    checked={formData.excecaoSimulacao}
                    onChange={handleChange}
                    disabled={saving}
                  />
                  <span>Este CNPJ será uma exceção ao preencher simulação</span>
                </label>
              </div>
            </div>
          </div>

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleCancel}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="loading"></span>
                  Salvando...
                </>
              ) : (
                'Salvar'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClienteFormPage;


