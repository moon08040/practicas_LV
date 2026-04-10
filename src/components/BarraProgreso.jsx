import React from 'react';

function BarraProgreso({ valor, etiqueta }) {
  // Color dinámico según el progreso
  const color = valor >= 80 ? 'success' : valor >= 50 ? 'warning' : 'danger';

  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between mb-1">
        <small className="fw-bold">{etiqueta}</small>
        <small>{valor}%</small>
      </div>
      <div className="progress" style={{ height: '10px' }}>
        <div 
          className={`progress-bar bg-${color} progress-bar-striped progress-bar-animated`} 
          style={{ width: `${valor}%` }}
          role="progressbar" 
          aria-valuenow={valor} 
          aria-valuemin={0} 
          aria-valuemax={100} 
        />
      </div>
    </div>
  );
}

export default BarraProgreso;