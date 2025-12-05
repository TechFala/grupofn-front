import React, { useState } from 'react';
import Modal from './Modal';
import './CNPJSelectModal.css';

const CNPJSelectModal = ({ 
  isOpen, 
  onClose, 
  onSelect,
  cnpjs = []
}) => {
  const [selectedCnpj, setSelectedCnpj] = useState(null);

  const handleSelect = () => {
    if (selectedCnpj) {
      onSelect(selectedCnpj);
      onClose();
    }
  };

  if (cnpjs.length === 0) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Selecionar CNPJ" size="small">
        <div className="cnpj-select-modal">
          <p className="no-cnpjs-message">
            Nenhum CNPJ disponível
          </p>
          <button className="btn btn-ghost" onClick={onClose}>
            Fechar
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Selecionar CNPJ" size="medium">
      <div className="cnpj-select-modal">
        <p className="modal-description">
          Selecione o CNPJ que deseja visualizar:
        </p>
        <div className="cnpjs-list">
          {cnpjs.map((cnpj) => (
            <div
              key={cnpj.id}
              className={`cnpj-item ${selectedCnpj?.id === cnpj.id ? 'selected' : ''}`}
              onClick={() => setSelectedCnpj(cnpj)}
            >
              <div className="cnpj-radio">
                <div className={`radio-circle ${selectedCnpj?.id === cnpj.id ? 'checked' : ''}`}>
                  {selectedCnpj?.id === cnpj.id && <div className="radio-dot" />}
                </div>
              </div>
              <div className="cnpj-info">
                <h3 className="cnpj-razao-social">{cnpj.razaoSocial}</h3>
                <p className="cnpj-cnpj">{cnpj.cnpj}</p>
                {cnpj.progresso !== undefined && (
                  <div className="cnpj-progresso">
                    <span className="progresso-label">Progresso:</span>
                    <div className="progresso-bar-small">
                      <div
                        className="progresso-fill"
                        style={{ width: `${cnpj.progresso}%` }}
                      />
                    </div>
                    <span className="progresso-texto">{cnpj.progresso}%</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="cnpj-actions">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSelect}
            disabled={!selectedCnpj}
          >
            Selecionar
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CNPJSelectModal;



