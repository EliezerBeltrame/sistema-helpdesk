import React from 'react';

export function ListaChamados({ chamados, loading }) {
  const getBadgeColor = (prioridade) => {
    switch (prioridade) {
      case 'Alta':
        return 'bg-danger';
      case 'Média':
        return 'bg-warning text-dark';
      case 'Baixa':
        return 'bg-success';
      default:
        return 'bg-secondary';
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary mb-3" role="status">
          <span className="visually-hidden">Carregando...</span>
        </div>
        <p className="text-muted fw-medium">Carregando chamados...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="h4 text-primary fw-bold mb-1">Chamados Abertos</h2>
          <p className="text-muted small mb-0">Lista geral de solicitações de suporte registradas no sistema.</p>
        </div>
        <span className="badge bg-secondary px-3 py-2">
          Total: {chamados.length}
        </span>
      </div>

      {chamados.length === 0 ? (
        <div className="card shadow-sm border-0 text-center py-5">
          <div className="card-body">
            <p className="text-muted mb-0">Nenhum chamado registrado no momento.</p>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {chamados.map((chamado) => (
            <div className="col-md-6 col-lg-4" key={chamado.id}>
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <span className="badge bg-light text-dark border">
                        #{chamado.id}
                      </span>
                      <span className={`badge ${getBadgeColor(chamado.prioridade)}`}>
                        {chamado.prioridade}
                      </span>
                    </div>
                    <h5 className="card-title fw-semibold text-dark mb-1">
                      {chamado.tipo} — <span className="text-muted fs-6">{chamado.setor}</span>
                    </h5>
                    <p className="card-text text-secondary small mb-3">
                      {chamado.descricao}
                    </p>
                  </div>
                  <div className="border-top pt-2 mt-2">
                    <small className="text-muted d-block">
                      <strong>Solicitante:</strong> {chamado.solicitante}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
