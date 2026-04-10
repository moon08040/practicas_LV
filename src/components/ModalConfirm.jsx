import React from 'react';

function ModalConfirm({ visible, nombre, onConfirmar, onCancelar }) {
  if (!visible) return null; // No renderiza si no es visible

  return (
    <>
      {/* Overlay oscuro */}
      <div 
        className="modal-backdrop fade show" 
        style={{ zIndex: 1040 }} 
      />

      {/* Modal */}
      <div 
        className="modal show d-block" 
        style={{ zIndex: 1050 }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Confirmar eliminación</h5>
            </div>
            <div className="modal-body">
              ¿Seguro que deseas eliminar a <strong>{nombre}</strong>?
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-secondary" 
                onClick={onCancelar}
              >
                Cancelar
              </button>
              <button 
                className="btn btn-danger" 
                onClick={onConfirmar}
              >
                Si, eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ModalConfirm;