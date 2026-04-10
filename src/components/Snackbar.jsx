import React, { useEffect } from 'react';

function Snackbar({ mensaje, tipo = 'success', onCerrar }) {
  useEffect(() => {
    // Crear temporizador al montar
    const timer = setTimeout(() => {
      onCerrar();
    }, 3000);

    // Limpiar al desmontar (cleanup) o si onCerrar cambia
    return () => clearTimeout(timer);
  }, [onCerrar]); // Agregamos onCerrar como dependencia

  if (!mensaje) return null; // Seguridad: si no hay mensaje, no renderiza nada

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        minWidth: '300px'
      }}
    >
      <div 
        className={`alert alert-${tipo} d-flex justify-content-between align-items-center shadow-lg mb-0`}
        role="alert"
      >
        <span>{mensaje}</span>
        <button
          type="button"
          className="btn-close"
          onClick={onCerrar}
          aria-label="Close"
        />
      </div>
    </div>
  );
}

export default Snackbar;