import React, { useState, useRef } from 'react';
import Modal from './Modal';
import './UploadModal.css';

const UploadModal = ({ 
  isOpen, 
  onClose, 
  onUpload,
  title = 'Upload de Arquivo',
  accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png',
  maxSize = 10 * 1024 * 1024, // 10MB
  multiple = false
}) => {
  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList) => {
    const fileArray = Array.from(fileList);
    const validFiles = [];
    const errors = [];

    fileArray.forEach(file => {
      // Validar tamanho
      if (file.size > maxSize) {
        errors.push(`${file.name}: Arquivo muito grande (máximo ${maxSize / 1024 / 1024}MB)`);
        return;
      }

      // Validar tipo
      const extension = '.' + file.name.split('.').pop().toLowerCase();
      if (accept && !accept.split(',').some(ext => extension.includes(ext.trim()))) {
        errors.push(`${file.name}: Tipo de arquivo não permitido`);
        return;
      }

      validFiles.push(file);
    });

    if (errors.length > 0) {
      alert('Erros encontrados:\n' + errors.join('\n'));
    }

    if (multiple) {
      setFiles(prev => [...prev, ...validFiles]);
    } else {
      setFiles(validFiles);
    }
  };

  const handleRemove = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert('Selecione pelo menos um arquivo');
      return;
    }

    setUploading(true);
    try {
      await onUpload(multiple ? files : files[0]);
      setFiles([]);
      onClose();
    } catch (error) {
      alert('Erro ao fazer upload: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="medium">
      <div className="upload-modal">
        <div
          className={`upload-dropzone ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={handleFileInput}
            style={{ display: 'none' }}
          />
          <div className="dropzone-content">
            <span className="dropzone-icon">📤</span>
            <p className="dropzone-text">
              Arraste arquivos aqui ou clique para selecionar
            </p>
            <p className="dropzone-hint">
              Formatos aceitos: {accept.replace(/\./g, '').replace(/,/g, ', ')}
              <br />
              Tamanho máximo: {maxSize / 1024 / 1024}MB
            </p>
          </div>
        </div>

        {files.length > 0 && (
          <div className="upload-files-list">
            <h3 className="files-list-title">Arquivos selecionados:</h3>
            {files.map((file, index) => (
              <div key={index} className="file-item">
                <div className="file-info">
                  <span className="file-icon">📄</span>
                  <div className="file-details">
                    <span className="file-name">{file.name}</span>
                    <span className="file-size">{formatFileSize(file.size)}</span>
                  </div>
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleRemove(index)}
                  disabled={uploading}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="upload-actions">
          <button
            className="btn btn-ghost"
            onClick={onClose}
            disabled={uploading}
          >
            Cancelar
          </button>
          <button
            className="btn btn-primary"
            onClick={handleUpload}
            disabled={files.length === 0 || uploading}
          >
            {uploading ? 'Enviando...' : 'Enviar'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default UploadModal;



