import { useState } from "react";
import Encabezado from "./encabezado";
import TarjetaCafe from "./tarjeta";
import "./App.css";

function App() {
  const [cantidad, setCantidad] = useState(1);

  return (
    <div className="app">
      <Encabezado />

      <div className="input-container">
        <label>Cantidad de cafés:</label>

        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(Number(e.target.value))}
        />
      </div>

      <TarjetaCafe cantidad={cantidad} />
    </div>
  );
}

export default App;