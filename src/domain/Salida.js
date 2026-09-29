//tamaños de los juegos
export const TAMANOS = [50,58,66,46,42,54];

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
    return Object.entries(this.juegos).reduce((suma,[tamano,cantidad])=> suma + Number(tamano) * cantidad,0);
    //Object.entries(this.juegos) convierte el objeto de juegos en un array de pares[clave,valor] la clave sale como texto
    //.reduce(...) recorre un array y lo va acumulando en un solo valor. recibe una funcion que se ejecuta po cada elemento y un valor inicial ( 0 acá)
  }
}