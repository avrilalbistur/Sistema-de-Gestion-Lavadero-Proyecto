export function CampoCantidad({tamano, valor, onCambio}){
  return(
    <div>
      <label htmlFor={`cantidad-${tamano}`} style={{padding:"5px"}}>Juegos de {tamano}</label>
      <input  id={`cantidad-${tamano}`} type="number" min="0" style={{width:"40px"}} value={valor} onChange={evento => onCambio(tamano, evento.target.value)} />
    </div>
  )
}

