import { useState } from 'react'
function Navbar({ seccionActiva, onNavegar }) {
const [menuAbierto, setMenuAbierto] = useState(false)
return (
<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
<div className="container">
<a className="navbar-brand">MiApp</a>
{/* Botón hamburguesa */}
<button
className="navbar-toggler"
onClick={() => setMenuAbierto(!menuAbierto)}
>
<span className="navbar-toggler-icon" />
</button>
<div className={`collapse navbar-collapse
${menuAbierto ? 'show' : ''}`}>
<ul className="navbar-nav">
{['Estudiantes', 'Cursos', 'Reportes'].map(sec => (
<li key={sec} className="nav-item">
<button
className={`nav-link btn btn-link
${seccionActiva === sec ? 'active' : ''}`}
onClick={() => onNavegar(sec)}
>{sec}</button>
</li>
))}
</ul>
</div>
</div>
</nav>
)
}
export default Navbar