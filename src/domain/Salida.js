//tamaños de los juegos
export const TAMANOS = [50,58,66,46,42,54];
export const DESTINOS = ["Montevideo","Rivera", "Artigas", "Tacuarembo"]


export class Salida {
  //Atributos y constructor
  constructor({id, fecha, destino, juegos}){
    this.id = id ?? crypto.randomUUID();// genera un ID nuevo en caso de no llegar con uno
    this.fecha = fecha;
    this.destino = destino;
    this.juegos = juegos; //{ 50: 5, 66: 3, 42: 2, 58: 5, 46: 1 }
  }

  //Propiedades
  totalCabezales(){
    return totalDeJuegos(this.juegos);
  }
}

export function totalDeJuegos(juegos){
  return Object.entries(juegos).reduce((suma,[tamano,cantidad])=> suma + Number(tamano) * cantidad,0);
}