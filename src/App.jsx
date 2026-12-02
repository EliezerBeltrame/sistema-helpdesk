import React, { useState } from 'react';
import { NavBar } from './components/NavBar';
import { FormChamado } from './components/FormChamado';
import { ListaChamados } from './components/ListaChamados';
import { useFetch } from './hooks/useFetch';

export default function App() {
  const [paginaAtiva, setPaginaAtiva] = useState('lista');
  const { data: chamados, setData: setChamados, loading } = useFetch('http://localhost:3000/chamados');

  const handleAdicionarChamado = (novoChamado) => {
    setChamados((prev) => [...prev, novoChamado]);
    setPaginaAtiva('lista');
  };

  return (
    <div className="min-vh-100 bg-light d-flex flex-column">
      <NavBar paginaAtiva={paginaAtiva} onMudarPagina={setPaginaAtiva} />

      <main className="container my-4 flex-grow-1">
        {paginaAtiva === 'form' && (
          <FormChamado onAdicionarChamado={handleAdicionarChamado} />
        )}

        {paginaAtiva === 'lista' && (
          <ListaChamados chamados={chamados} loading={loading} />
        )}
      </main>

      <footer className="bg-white text-center py-3 border-top text-muted small">
        <div className="container">
          Helpdesk TI — Sistema de Abertura de Chamados &copy; 2026
        </div>
      </footer>
    </div>
  );
}
