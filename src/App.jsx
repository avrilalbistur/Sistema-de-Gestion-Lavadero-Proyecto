import { useState } from "react";
import {CampoCantidad} from "./componentes/campoCantidad.jsx"
import {FormularioSalida} from "./componentes/FormularioSalida.jsx"

export default function App() {
  const [salidas, setSalidas] = useState([]);

  function handleAgregar(salida){
    setSalidas(anterior => [...anterior, salida]);
  }

  function handleEliminar(id){
    setSalidas(anterior => anterior.filter(salida => salida.id !== id));
  }
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
    <h1>LAVADERO LAS TORRES</h1>
    <FormularioSalida onAgregar={handleAgregar} onEliminar={handleEliminar}/>
    <ul>
      {salidas.map(salida=> (
        <li key={salida.id}>
          {salida.fecha}- {salida.destino}- {salida.totalCabezales()}
          <button type="button" onClick={() => handleEliminar(salida.id)}>Eliminar</button>
        </li>
      ))}
    </ul>
    </div>
  );
}

