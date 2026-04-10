import React, { useState, useEffect } from 'react';

// 1. EL HOOK PERSONALIZADO (Definido fuera del componente App)
function useProgreso() {
  const [progreso, setProgreso] = useState(0);
  const [corriendo, setCorriendo] = useState(false);

  useEffect(() => {
    if (!corriendo) return;

    const interval = setInterval(() => {
      setProgreso((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setCorriendo(false);
          return 100;
        }
        return prev + 5;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [corriendo]);

  const iniciar = () => {
    setProgreso(0);
    setCorriendo(true);
  };

  return { progreso, corriendo, iniciar };
}

// 2. COMPONENTE DE BARRA DE PROGRESO (También en el mismo archivo)
function BarraProgreso({ valor, etiqueta }) {
  const color = valor >= 80 ? 'success' : valor >= 50 ? 'warning' : 'danger';
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between mb-1">
        <small className="fw-bold">{etiqueta}</small>
        <small>{valor}%</small>
      </div>
      <div className="progress" style={{ height: '15px' }}>
        <div 
          className={`progress-bar bg-${color} progress-bar-striped progress-bar-animated`} 
          style={{ width: `${valor}%` }}
        />
      </div>
    </div>
  );
}

// 3. COMPONENTE PRINCIPAL
function App() {
  const { progreso, corriendo, iniciar } = useProgreso();

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="mb-4">Práctica de Hooks y UI</h2>
        
        <BarraProgreso 
          valor={progreso} 
          etiqueta={corriendo ? "Procesando datos..." : "Sistema listo"} 
        />

        <button 
          className={`btn ${corriendo ? 'btn-secondary' : 'btn-primary'} mt-3`}
          onClick={iniciar}
          disabled={corriendo}
        >
          {corriendo ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" />
              Cargando...
            </>
          ) : 'Iniciar Simulación'}
        </button>
        
        {progreso === 100 && !corriendo && (
          <div className="alert alert-success mt-3 animate__animated animate__fadeIn">
            ¡Proceso completado con éxito!
          </div>
        )}
      </div>
    </div>
  );
}

export default App;