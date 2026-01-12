import Cl_mAsistente, { iAsistente } from "./Cl_mAsistente.js";
import Cl_mEvento, {iResultadoReporte} from "./Cl_mEvento.js";
import Cl_vEvento from "./Cl_vEvento.js";
import { opcionFicha } from "./tools/core.tools.js";

export default class Cl_controlador {
  public modelo: Cl_mEvento;
  public vista: Cl_vEvento;
  constructor(modelo: Cl_mEvento, vista: Cl_vEvento) {
    this.modelo = modelo;
    this.vista = vista;
  }
  addAsistente({
    dtAsistente,
    callback,
  }: {
    dtAsistente: iAsistente;
    callback: (error: string | false) => void;
  }): void {
    this.modelo.addAsistente({
      dtAsistente,
      callback,
    });
  }
  editAsistente({
    dtAsistente,
    callback,
  }: {
    dtAsistente: iAsistente;
    callback: (error: string | boolean) => void;
  }): void {
    this.modelo.editAsistente({
      dtAsistente,
      callback,
    });
  }
 
  deleteAsistente({
    nombre,
    callback,
  }: {
    nombre: string;
    callback: (error: string | boolean) => void;
  }): void {
    this.modelo.deleteAsistente({
      nombre,
      callback,
    });
  }
  
  Asistente(nombre: string): Cl_mAsistente | null {
    let asistente = this.modelo.Asistente(nombre);
    if (asistente) return new Cl_mAsistente(asistente.toJSON());
    else return null;
  }
  
  get dtAsistente(): iAsistente[] {
    console.log("CONTROLADOR - dtAsistente getter llamado");
    let dtAsistente = this.modelo.dtAsistente();
    console.log("CONTROLADOR - dtAsistente llamado - Retornando:", dtAsistente.length, "Asistentes");
    console.log("CONTROLADOR - Asistentes recibidos del modelo:", dtAsistente.map(a => `${a.nombre} (${a.tipo})`));
    console.log("CONTROLADOR - Asistentes ordenados:", dtAsistente.map(a => `${a.nombre} (${a.tipo})`));
    return dtAsistente;
  }

  //codigo para Reporte
  get dtReporte(): iResultadoReporte[] {
      // Solicita el reporte al modelo
      return this.modelo.generarReporte();
    }

  activarVista({
  vista,
  opcion,
  objeto,
  asistente,
}: {
  vista: string;
  opcion?: opcionFicha;
  objeto?: Cl_mAsistente;
  asistente?: iAsistente;
}): void {
(this.vista as any).activarVista({ vista, opcion, objeto, asistente, controlador: this });
}

  verificarEstadoEstadisticas(): void {
  console.log("CONTROLADOR - ===== ESTADO ACTUAL DE ESTADISTICAS =====");
  console.log("CONTROLADOR - Total de Estadisticas:", this.dtAsistente.length);
  console.log("CONTROLADOR - Detalles:");
  this.dtAsistente.forEach((a, index) => {
    console.log(`  ${index + 1}. Evento: ${a.evento} |
                                Asistente: ${a.nombre} | 
                                Observación: ${a.observacion}`);
  });
  console.log("CONTROLADOR - ===== FIN VERIFICACIÓN =====");
}
}