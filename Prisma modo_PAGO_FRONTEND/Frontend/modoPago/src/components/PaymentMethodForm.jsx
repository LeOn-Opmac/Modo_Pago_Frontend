import axios from 'axios';
import { useState } from 'react';

export default function PaymentMethodForm({ onSuccess }) {
  const [form, setForm] = useState({ numero: '', nombre: '', detalle: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/metodos', form);
      setForm({ numero: '', nombre: '', detalle: '' });
      onSuccess();
      alert('Método creado con éxito');
    } catch (error) {
      alert(error + 'Error al crear');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <h2>Crear Nuevo Método</h2>
      <input
        name="numero"
        type="number"
        placeholder="Número (único)"
        value={form.numero}
        onChange={handleChange}
        required
        style={{ margin: '0.5rem', padding: '0.5rem' }}
      />
      <input
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={handleChange}
        required
        style={{ margin: '0.5rem', padding: '0.5rem' }}
      />
      <input
        name="detalle"
        placeholder="Detalle (opcional)"
        value={form.detalle}
        onChange={handleChange}
        style={{ margin: '0.5rem', padding: '0.5rem', width: '300px' }}
      />
      <br />
      <button type="submit" style={{ padding: '0.7rem 1.5rem', marginTop: '1rem' }}>
        Guardar
      </button>
    </form>
  );
}