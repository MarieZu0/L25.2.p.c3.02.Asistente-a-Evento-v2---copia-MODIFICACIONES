/**
 *
    GESTION DE ASISTENTES
    
    Se difunde una app para registro (Vista Usuarios)
    Se realizan confirmaciones (Vista Administrador)
    Se procesan asistentes (Vista Administrador)
    Se procesan estadisticas (Vista Administrador)
    Se difunde informacion (Vista usuario)
 */
import Cl_controlador from "./Cl_controlador.js";
import Cl_mEvento from "./Cl_mEvento.js";
import Cl_vEvento from "./Cl_vEvento.js";
import Cl_dcytDb from "https://gtplus.net/forms2/dcytDb/api/Cl_dcytDb.php?v251110-2150";
export default class Cl_index {
    constructor() {
        this.modelo = new Cl_mEvento();
        this.modelo.cargar((error) => {
            if (error)
                alert(error);
            if (error)
                throw new Error(error);
            let vista = new Cl_vEvento();
            let controlador = new Cl_controlador(this.modelo, vista);
            vista.controlador = controlador;
            vista.refresh();
            window.editarAsistente = (nombre) => {
                var _a;
                controlador.activarVista({
                    vista: "asistente",
                    opcion: "edit",
                    objeto: (_a = controlador.Asistente(nombre)) !== null && _a !== void 0 ? _a : undefined
                });
            };
            window.eliminarAsistente = (nombre) => {
                if (confirm(`¿Está seguro de eliminar el asistente "${nombre}"?`)) {
                    controlador.deleteAsistente({
                        nombre,
                        callback: (error) => {
                            if (error) {
                                alert(`No se pudo eliminar el asistente "${nombre}".\n${error}`);
                            }
                            else {
                                vista.activarVista({ vista: "vEvento" });
                            }
                        },
                    });
                }
            };
        });
        window.limpiarTodosDatos = () => this.limpiarTodosDatos();
        this.verificarSistema();
    }
    verificarSistema() {
        console.log("=== VERIFICACIÓN DEL SISTEMA ===");
        try {
            if (typeof window.editarAsistente === 'function') {
                console.log("window.editarAsistente - Definida correctamente");
            }
            else {
                console.log("window.editarAsistente - No definida");
            }
            if (typeof window.eliminarAsistente === 'function') {
                console.log("window.eliminarAsistente - Definida correctamente");
            }
            else {
                console.log("window.eliminarAsistente - No definida");
            }
            // Verificar limpiarTodosDatos
            if (typeof window.limpiarTodosDatos === 'function') {
                console.log("window.limpiarTodosDatos - Definida correctamente");
            }
            else {
                console.log("window.limpiarTodosDatos - No definida");
            }
            // Verificar carga de datos
            console.log("Sistema de Gestión de Asistentes cargado exitosamente");
            console.log("Funciones disponibles:");
            console.log("   - cargarDatosPrueba(): Carga 30 asistentes de ejemplo");
            console.log("   - limpiarTodosLosDatos(): Limpia todos los datos");
            console.log("   - window.editarAsistente(nombre): Editar asistente");
            console.log("   - window.eliminarAsistente(nombre): Eliminar asistente");
        }
        catch (error) {
            console.error("Error en verificación del sistema:", error);
        }
    }
    // Método para limpiar todos los datos
    limpiarTodosDatos() {
        console.log("Iniciando limpieza de todos los datos...");
        const db = new Cl_dcytDb({ aliasCuenta: "TERANEXUS CORE" });
        // Limpiar localStorage
        localStorage.clear();
        console.log("localStorage limpiado");
        // Eliminar todas las puntuaciones
        db.listRecords({
            tabla: "Asistente",
            callback: ({ objects, error }) => {
                if (!error && objects && objects.length > 0) {
                    console.log(`Eliminando ${objects.length} Asistentes...`);
                    objects.forEach((a) => {
                        db.deleteRecord({
                            tabla: "Asistente",
                            object: a,
                            callback: () => { }
                        });
                    });
                    console.log("Asistentes eliminados");
                }
                else {
                    console.log("No hay Asistentes para eliminar");
                }
            }
        });
    }
}
