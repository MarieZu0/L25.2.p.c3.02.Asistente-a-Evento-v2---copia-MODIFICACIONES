import Cl_controlador from "./Cl_controlador.js";
import Cl_mAsistente, { iAsistente} from "./Cl_mAsistente.js";
import Cl_vAsistente from "./Cl_vAsistente.js";
import Cl_vGeneral from "./tools/Cl_vGeneral.js";
import { opcionFicha } from "./tools/core.tools.js";
import { iResultadoReporte } from "./Cl_mEvento.js";

export default class Cl_vEvento extends Cl_vGeneral {
    private vAsistente: Cl_vAsistente;
    private btAsistente: HTMLButtonElement;
    private btReporte: HTMLButtonElement;
    private reporteContainer: HTMLElement | null;

    constructor() {
        super({ formName: "evento" });
        this.vAsistente = new Cl_vAsistente();
        this.vAsistente.show({ ver: false });
        this.reporteContainer = document.getElementById('reporte');

        
        this.btAsistente = this.crearHTMLButtonElement("btAsistente", {
            onclick: () => this.controlador!.activarVista({ vista: "asistente", opcion: opcionFicha.add }),
        });
        
        this.btReporte = this.crearHTMLButtonElement("btReporte", {
            onclick: () => this.controlador!.activarVista({ vista: "reporte" }),
        });
    }

    
    private mostrarReporte(resultados: iResultadoReporte[]): void {
        console.log("VISTA - mostrarReporte() llamado con", resultados.length, "resultados");
        
        if (!this.reporteContainer) {
            console.error("No se encontró el contenedor del reporte");
            return;
        }
        
        if (resultados.length === 0) {
            this.reporteContainer.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #666;">
                    <h3> REPORTE DE ASISTENTES</h3>
                    <p>No hay datos para mostrar</p>
                </div>
            `;
            return;
        }

        const reporte = resultados[0];
        
        // Crear contenido del reporte
        const contenidoReporte = `
            <div style="padding: 20px;">
                <h3 style="text-align: center; margin-bottom: 30px;">📊 REPORTE DE ASISTENTES</h3>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 30px;">
                    <div style="background: #e3f2fd; padding: 20px; border-radius: 8px; text-align: center;">
                        <h4>Total de Asistentes</h4>
                        <p style="font-size: 2em; font-weight: bold; color: #1976d2;">${reporte.totalAsistentes}</p>
                    </div>
                    
                    <div style="background: #f3e5f5; padding: 20px; border-radius: 8px; text-align: center;">
                        <h4>Confirmados</h4>
                        <p style="font-size: 2em; font-weight: bold; color: #7b1fa2;">${reporte.totalRegistrados}</p>
                    </div>
                    
                    <div style="background: #fff3e0; padding: 20px; border-radius: 8px; text-align: center;">
                        <h4>Pendientes</h4>
                        <p style="font-size: 2em; font-weight: bold; color: #f57c00;">${reporte.cntInvitadosSinConfirmar}</p>
                    </div>
                    
                    <div style="background: #e8f5e8; padding: 20px; border-radius: 8px; text-align: center;">
                        <h4>% Sin Confirmar</h4>
                        <p style="font-size: 2em; font-weight: bold; color: #388e3c;">${reporte.porcentajeSinConfirmar.toFixed(1)}%</p>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
                    <div>
                        <h4>Distribución por Tipo</h4>
                        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                            <thead>
                                <tr style="background-color: #f5f5f5;">
                                    <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Tipo</th>
                                    <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Cantidad</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${Object.entries(reporte.cntPorTipo).map(([tipo, cantidad]) => `
                                    <tr>
                                        <td style="border: 1px solid #ddd; padding: 8px;">${tipo}</td>
                                        <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${cantidad}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    
                    <div>
                        <h4>Tasa de Asistencia por Tipo</h4>
                        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                            <thead>
                                <tr style="background-color: #f5f5f5;">
                                    <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Tipo</th>
                                    <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">% Asistencia</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${Object.entries(reporte.tasaAsistentePorTipo).map(([tipo, porcentaje]) => `
                                    <tr>
                                        <td style="border: 1px solid #ddd; padding: 8px;">${tipo}</td>
                                        <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${porcentaje.toFixed(1)}%</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div style="margin-top: 30px; text-align: center;">
                    <button onclick="document.getElementById('reporte').style.display='none'" 
                            style="background: #2196f3; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer;">
                        Cerrar Reporte
                    </button>
                </div>
            </div>
        `;

        this.reporteContainer.innerHTML = contenidoReporte;
    }

    activarVista({
        vista,
        opcion,
        objeto,
        asistente,
        controlador
    }: {
        vista: string;
        opcion?: opcionFicha;
        objeto?: Cl_vAsistente;
        asistente?: iAsistente;
        controlador?: Cl_controlador;
    }): void {
        super.show({ ver: false});
        this.vAsistente.show({ ver: false });
        
        if (this.reporteContainer) {
            (this.reporteContainer as HTMLElement).style.display = 'none';
        }

        switch (vista) {
            case 'vEvento':
                super.show({ ver: true });
                // Limpiar event listener del botón reporte
                const btVolverReporte = document.getElementById('reporte_btVolver');
                if (btVolverReporte) {
                    btVolverReporte.onclick = null;
                }
                break;
                
            case 'asistente':
                this.vAsistente.show({ ver: true, Asistente: objeto as iAsistente | Cl_mAsistente | undefined, opcion });
                break;
                
            case 'reporte':
                if (controlador) {
                    const resultados = controlador.dtReporte;
                    this.mostrarReporte(resultados);
                    
                    if (this.reporteContainer) {
                        (this.reporteContainer as HTMLElement).style.display = 'block';
                    
                        const btVolverReporte = document.getElementById('reporte_btVolver');
                        if (btVolverReporte) {
                            btVolverReporte.onclick = null;
                            btVolverReporte.onclick = () => {
                                console.log("VISTA - Botón Volver del reporte clickeado");
                                controlador.activarVista({ vista: "vEvento" });
                            };
                        }
                    }
                }
                break;
                
            default:
                console.error("Vista no reconocida:", vista);
        }
    }

    set controlador(controlador: Cl_controlador){
        super.controlador = controlador;
        this.vAsistente.controlador = controlador;
    }
    
    get controlador(): Cl_controlador | null {
        return super.controlador;
    }
}