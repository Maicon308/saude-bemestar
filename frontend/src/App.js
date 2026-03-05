import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import ListaHabitos from './components/ListaHabitos';
import FormularioHabito from './components/FormularioHabito';

const API_BASE_URL = 'http://localhost:8000/api';

function App() {
  const [habitos, setHabitos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // Buscar hábitos do backend
  const buscarHabitos = async () => {
    try {
      setCarregando(true);
      const response = await axios.get(`${API_BASE_URL}/habitos/`);
      setHabitos(response.data.results || response.data);
      setErro(null);
    } catch (error) {
      console.error('Erro ao buscar hábitos:', error);
      setErro('Erro ao conectar com o servidor. Certifique-se de que o Django está em execução.');
    } finally {
      setCarregando(false);
    }
  };

  // Carregar hábitos ao montar componente
  useEffect(() => {
    buscarHabitos();
  }, []);

  // Adicionar novo hábito
  const handleAdicionarHabito = async (novoHabito) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/habitos/`, novoHabito);
      setHabitos([response.data, ...habitos]);
      setMostrarFormulario(false);
      alert('Hábito adicionado com sucesso!');
    } catch (error) {
      console.error('Erro ao adicionar hábito:', error);
      alert('Erro ao adicionar hábito. Tente novamente.');
    }
  };

  // Deletar hábito
  const handleDeletarHabito = async (id) => {
    if (window.confirm('Tem certeza que deseja deletar este hábito?')) {
      try {
        await axios.delete(`${API_BASE_URL}/habitos/${id}/`);
        setHabitos(habitos.filter(habito => habito.id !== id));
        alert('Hábito deletado com sucesso!');
      } catch (error) {
        console.error('Erro ao deletar hábito:', error);
        alert('Erro ao deletar hábito. Tente novamente.');
      }
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>💪 Sistema de Saúde e Bem-Estar</h1>
        <p>Gerencie seus hábitos saudáveis</p>
      </header>

      <main className="container">
        <div className="controls">
          <button 
            className="btn btn-primary"
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
          >
            {mostrarFormulario ? '✕ Cancelar' : '+ Adicionar Hábito'}
          </button>
          <button 
            className="btn btn-secondary"
            onClick={buscarHabitos}
            disabled={carregando}
          >
            {carregando ? 'Carregando...' : 'Atualizar'}
          </button>
        </div>

        {mostrarFormulario && (
          <FormularioHabito onSubmit={handleAdicionarHabito} />
        )}

        {erro && (
          <div className="erro">
            <p>{erro}</p>
          </div>
        )}

        {carregando ? (
          <div className="carregando">
            <p>Carregando hábitos...</p>
          </div>
        ) : (
          <ListaHabitos 
            habitos={habitos}
            onDeletar={handleDeletarHabito}
          />
        )}
      </main>

      <footer className="footer">
        <p>Desenvolvido por Maicon Roberto Lima da Matta - RU: 4935523</p>
      </footer>
    </div>
  );
}

export default App;
