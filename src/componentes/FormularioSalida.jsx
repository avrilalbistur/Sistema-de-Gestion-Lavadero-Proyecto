import { useState } from "react"
import {TAMANOS, totalDeJuegos, DESTINOS, Salida,} from "../domain/Salida"
import { CampoCantidad } from "./campoCantidad";

export function FormularioSalida({ onAgregar}){
  //memoria
  const [cantidades, setCantidades] = useState({});
  const [dia, setDia] = useState(hoy);
  const [destino, setDestino] = useState("");

  //funciones de eventos
  function handleCambio(tamano,valor){
    setCantidades(anterior => ({...anterior, [tamano]: valor }));
  }

  function handleSubmit(evento){
    evento.preventDefault();
    let fecha = hoy();
    let salida = new Salida({ fecha,destino,juegos})
    onAgregar(salida);
    setCantidades({})
  }

  function hoy(){
    return new Date().toLocaleDateString('sv-SE');
  }

  

  //datos calculados
  const juegos = Object.fromEntries(TAMANOS.map(tamano => [tamano, Number(cantidades[tamano]) || 0]));
  const total = totalDeJuegos(juegos);
  //lo que se dibuja
  return (
    <div>
      <div>
        <label htmlFor="dia">Día </label>
        <input id="dia" type="date" required value={dia} onChange={evento => setDia(evento.target.value)}/>
      </div>
      <div style={{ display: "flex", gap:"16px", flexWrap:"wrap"}}>
        {TAMANOS.map(tamano => (
          <CampoCantidad key={tamano} tamano={tamano} valor={cantidades[tamano] ?? ""} onCambio={handleCambio}/>
        ))}
      </div>
      <div>
        <label htmlFor="destino">Destino: </label>
        <select name="destino" id="destino" required value={destino} onChange={evento => setDestino(evento.target.value)}>
          <option value="">Selecciona un destino</option>
          {DESTINOS.map(destino => (<option key={destino} value={destino}>{destino}</option> ))}
        </select>
      </div>
      <div>
        <h2>Total del Día: {total} </h2>
      </div>
      <form onSubmit={handleSubmit}>
        <button type="submit" disabled={total === 0}>Agregar</button>
      </form>
    </div>
  )
}