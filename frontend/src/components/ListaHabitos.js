import React from 'react';
import './ListaHabitos.css';

function ListaHabitos({ habitos, onDeletar }) {
  if (habitos.length === 0) {
    return (
      <div className="lista-vazia">
        <p>📋 Nenhum hábito cadastrado ainda.</p>
        <p>Comece adicionando um novo hábito para sua saúde!</p>
      </div>
    );
  }

  return (
    <div className="lista-habitos">
      <h2>Seus Hábitos ({habitos.length})</h2>
      <div className="habitos-grid">
        {habitos.map((habito) => (
          <div key={habito.id} className="habito-card">
            <h3>{habito.titulo}</h3>
            <p className="descricao">{habito.descricao}</p>
            <div className="meta-info">
              <span className="data">
                📅 {new Date(habito.criado_em).toLocaleDateString('pt-BR')}
              </span>
            </div>
            <button 
              className="btn-deletar"
              onClick={() => onDeletar(habito.id)}
              title="Deletar hábito"
            >
              🗑️ Deletar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListaHabitos;
