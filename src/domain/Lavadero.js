export class Lavadero{
constructor(destinos){
this.destinos = destinos;
this.salidas = [];
}

//PROPIEDADES
agregar(salida){
  this.salidas.push(salida);//agrego una salida al array de salidas
}

eliminar(id){
  this.salidas = this.salidas.filter(s => s.id !== id);//filter arma un array nuevo con todas las salidas cuyo id sea distinto al pasado por parámetro
}

//para armar la tabla de la planilla con una fila por fecha,una columna por destino y una fila de totales
tabla(){
  const filas = {};
  const totales = Object.fromEntries(this.destinos.map(d => [d,0])); // crea un objeto del estilo {destino1: 0, destino2: 0, ...}
  for(const s of this.salidas){
    filas[s.fecha] ??= Object.fromEntries(this.destinos.map(d => [d,0]));// ??= retorna el valor de la izquierda salvo que sea null o undefined
    filas[s.fecha][s.destino] += s.totalCabezales();
    totales[s.destino] += s.totalCabezales();
  }
  return {filas,totales};
}
}