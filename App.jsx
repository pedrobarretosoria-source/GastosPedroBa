import { useState } from "react";

export default function App() {
  const [gasto, setGasto] = useState("");
  const [lista, setLista] = useState([]);

  const agregar = () => {
    if (!gasto) return;
    setLista([...lista, gasto]);
    setGasto("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Registro de Gastos</h1>
      <input value={gasto} onChange={(e) => setGasto(e.target.value)} />
      <button onClick={agregar}>Agregar</button>
      <ul>
        {lista.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </div>
  );
}
