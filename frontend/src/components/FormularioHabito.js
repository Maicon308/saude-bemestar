import React, { useState } from 'react';
import './FormularioHabito.css';

function FormularioHabito({ onSubmit }) {
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
  });
  const [carregando, setCarregando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validação
    if (!formData.titulo.trim() || !formData.descricao.trim()) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    setCarregando(true);
    try {
      await onSubmit(formData);
      // Limpar formulário
      setFormData({
        titulo: '',
        descricao: '',
      });
    } catch (error) {
      console.error('Erro ao submeter formulário:', error);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="formulario-container">
      <h2>✍️ Adicionar Novo Hábito</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <div className="form-group">
          <label htmlFor="titulo">Título do Hábito *</label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            placeholder="Ex: Beber 2 litros de água por dia"
            maxLength="200"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição *</label>
          <textarea
            id="descricao"
            name="descricao"
            value={formData.descricao}
            onChange={handleChange}
            placeholder="Descreva os benefícios e detalhes do seu hábito..."
            rows="5"
            required
          />
        </div>

        <div className="form-actions">
          <button 
            type="submit"
            className="btn-enviar"
            disabled={carregando}
          >
            {carregando ? '⏳ Salvando...' : '💾 Salvar Hábito'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioHabito;
