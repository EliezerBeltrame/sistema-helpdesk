# Sistema de Abertura de Chamados de TI (Helpdesk)

Aplicação desenvolvida em **React + Vite** com **Bootstrap 5**, integrando requisições HTTP (GET/POST) via **JSON Server**, navegação por abas com NavBar (renderização condicional), formulário controlado e o desafio extra implementado (`useFetch` e badges coloridos por prioridade).

---

## Como Executar o Projeto

### 1. Instalar Dependências
Abra o terminal na pasta raiz do projeto e execute:
```bash
npm install
```

### 2. Iniciar o JSON Server (Backend Simulado)
Em um terminal separado, execute:
```bash
npm install -g json-server
json-server --watch db.json --port 3000
```

### 3. Iniciar a Aplicação React
Em outro terminal na pasta raiz do projeto, execute:
```bash
npm run dev
```
Acesse o link gerado pelo Vite no navegador (geralmente `http://localhost:5173`).
