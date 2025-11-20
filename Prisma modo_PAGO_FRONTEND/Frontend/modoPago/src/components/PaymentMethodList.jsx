import axios from 'axios';

export default function PaymentMethodList({ metodos, onDelete }) {
  const handleDelete = async (id) => {
    if (!confirm('¿Seguro que quieres eliminar?')) return;
    try {
      await axios.delete(`/api/metodos/${id}`);
      onDelete();
    } catch (err) {
      alert(err + 'Error al eliminar');
    }
  };

  return (
    <div>
      <h2>Lista de Métodos de Pago</h2>
      {metodos.length === 0 ? (
        <p>No hay métodos registrados</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Número</th>
              <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Nombre</th>
              <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Detalle</th>
              <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {metodos.map(m => (
              <tr key={m.id}>
                <td style={{ border: '1px solid #ccc', padding: '0.5rem', textAlign: 'center' }}>{m.numero}</td>
                <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{m.nombre}</td>
                <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{m.detalle || '-'}</td>
                <td style={{ border: '1px solid #ccc', padding: '0.5rem', textAlign: 'center' }}>
                  <button onClick={() => handleDelete(m.id)} style={{ background: 'red', color: 'white', border: 'none', padding: '0.4rem 0.8rem' }}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}