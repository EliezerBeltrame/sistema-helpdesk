import React from 'react';

export function NavBar({ paginaAtiva, onMudarPagina }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm mb-4">
      <div className="container">
        <span className="navbar-brand fw-bold">Helpdesk TI</span>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Alternar navegação"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none ${
                  paginaAtiva === 'lista' ? 'active fw-semibold text-white' : 'text-white-50'
                }`}
                onClick={() => onMudarPagina('lista')}
              >
                Chamados Abertos
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none ${
                  paginaAtiva === 'form' ? 'active fw-semibold text-white' : 'text-white-50'
                }`}
                onClick={() => onMudarPagina('form')}
              >
                Abrir Chamado
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
