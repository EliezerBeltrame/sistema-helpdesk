import React, { useState } from 'react';

export function FormChamado({ onAdicionarChamado }) {
  const [solicitante, setSolicitante] = useState('');
  const [setor, setSetor] = useState('');
  const [tipo, setTipo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prioridade, setPrioridade] = useState('');
  
  const [enviando, setEnviando] = useState(false);
  const [erroValidacao, setErroValidacao] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (solicitante.trim().length < 3) {
      setErroValidacao('O Nome do Solicitante deve ter no mínimo 3 caracteres.');
      return;
    }
    if (!setor) {
      setErroValidacao('Selecione um Setor obrigatório.');
      return;
    }
    if (!tipo) {
      setErroValidacao('Selecione um Tipo de Problema obrigatório.');
      return;
    }
    if (descricao.trim().length < 10) {
      setErroValidacao('A Descrição do Problema deve ter no mínimo 10 caracteres.');
      return;
    }
    if (!prioridade) {
      setErroValidacao('Selecione uma Prioridade obrigatória.');
      return;
    }

    setErroValidacao('');
    setEnviando(true);

    const novoChamado = {
      solicitante,
      setor,
      tipo,
      descricao,
      prioridade
    };

    fetch('http://localhost:3000/chamados', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(novoChamado),
    })
      .then((res) => res.json())
      .then((chamadoCriado) => {
        onAdicionarChamado(chamadoCriado);
        setEnviando(false);
      })
      .catch((err) => {
        console.error('Erro ao enviar chamado:', err);
        setEnviando(false);
        setErroValidacao('Erro ao conectar com o servidor. Verifique se o JSON Server está rodando.');
      });
  };

  return (
    <div className="card shadow border-0 mx-auto" style={{ maxWidth: '650px' }}>
      <div className="card-body p-4">
        <h2 className="card-title h4 mb-3 text-primary fw-bold">Abrir Novo Chamado Técnico</h2>
        <p className="text-muted small mb-4">Preencha os campos abaixo para registrar sua solicitação de suporte.</p>

        {erroValidacao && (
          <div className="alert alert-danger py-2 small" role="alert">
            {erroValidacao}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="solicitante" className="form-label fw-semibold small">Nome do Solicitante</label>
            <input
              type="text"
              id="solicitante"
              className="form-control"
              value={solicitante}
              onChange={(e) => setSolicitante(e.target.value)}
              placeholder="Digite seu nome completo (mín. 3 caracteres)"
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="setor" className="form-label fw-semibold small">Setor</label>
              <select
                id="setor"
                className="form-select"
                value={setor}
                onChange={(e) => setSetor(e.target.value)}
                required
              >
                <option value="">Selecione o setor...</option>
                <option value="TI">TI</option>
                <option value="RH">RH</option>
                <option value="Financeiro">Financeiro</option>
                <option value="Operações">Operações</option>
                <option value="Comercial">Comercial</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="tipo" className="form-label fw-semibold small">Tipo de Problema</label>
              <select
                id="tipo"
                className="form-select"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                required
              >
                <option value="">Selecione o tipo...</option>
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Rede">Rede</option>
                <option value="Acesso">Acesso</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="descricao" className="form-label fw-semibold small">Descrição do Problema</label>
            <textarea
              id="descricao"
              className="form-control"
              rows="3"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Descreva detalhadamente o ocorrido (mín. 10 caracteres)"
              required
            ></textarea>
          </div>

          <div className="mb-4">
            <label htmlFor="prioridade" className="form-label fw-semibold small">Prioridade</label>
            <select
              id="prioridade"
              className="form-select"
              value={prioridade}
              onChange={(e) => setPrioridade(e.target.value)}
              required
            >
              <option value="">Selecione a prioridade...</option>
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>
          </div>

          <div className="d-grid">
            <button
              type="submit"
              className="py-2 btn btn-primary fw-semibold"
              disabled={enviando}
            >
              {enviando ? 'Enviando...' : 'Cadastrar Chamado'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
