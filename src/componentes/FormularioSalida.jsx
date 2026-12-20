import { useState } from "react"
import {TAMANOS} from "../domain/Salida"
import { CampoCantidad } from "./campoCantidad";
export function FormularioSalida(){
  const [cantidades, setCantidades] = useState({});

  function handleCambio(tamano,valor){
    setCantidades(anterior => ({...anterior, [tamano]: valor }));
  }

  console.log(cantidades);
  
  return (
    <div>
      <h2>Nueva salida</h2>
      <div style={{ display: "flex", gap:"16px", flexWrap:"wrap"}}>
        {TAMANOS.map(tamano => (
          <CampoCantidad key={tamano} tamano={tamano} valor={cantidades[tamano] ?? ""} onCambio={handleCambio}/>
        ))}
      </div>
    </div>
  )
}