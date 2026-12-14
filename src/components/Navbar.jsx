import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm"><div className="container"><NavLink className="navbar-brand fw-bold" to="/">Eventos U</NavLink><div className="navbar-nav"><NavLink end className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/">Gestión de Eventos</NavLink><NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/participantes">Participantes e Inscripciones</NavLink></div></div></nav>;
}
