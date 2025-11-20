import { useState, useEffect } from 'react';
import axios from 'axios';
import PaymentMethodForm from './components/PaymentMethodForm';
import PaymentMethodList from './components/PaymentMethodList';

function App() {
  const [metodos, setMetodos] = useState([]);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    axios.get('/api/metodos')
      .then(res => setMetodos(res.data))
      .catch(err => console.error(err));
  }, [refresh]);

  const handleRefresh = () => setRefresh(!refresh);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Métodos de Pago</h1>
      <PaymentMethodForm onSuccess={handleRefresh} />
      <hr />
      <PaymentMethodList metodos={metodos} onDelete={handleRefresh} />
    </div>
  );
}

export default App;
