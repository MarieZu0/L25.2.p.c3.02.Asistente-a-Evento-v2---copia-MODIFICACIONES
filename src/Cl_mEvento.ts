import Cl_dcytDb from "https://gtplus.net/forms2/dcytDb/api/Cl_dcytDb.php?v251110-2150";
import Cl_mAsistente, {iAsistente } from "./Cl_mAsistente.js";

interface iResultAsistentes {
    objects: any[];
    error: string | false;
}

export interface iResultadoReporte {
    totalAsistentes: number;
    existeAsistentes: boolean;
    totalRegistrados: number;
    cntInvitadosSinConfirmar: number;
    porcentajeSinConfirmar: number;
    cntPorTipo: { [key: string]: number };
    tasaAsistentePorTipo: { [key: string]: number };
    nombresAsistentes: string[]
}

export default class Cl_mEvento {
    private db: Cl_dcytDb;
    private Asistentes: Cl_mAsistente[];
    readonly tbAsistente: string = "Asistente";

    constructor() {
        this.db = new Cl_dcytDb({ aliasCuenta: "TERANEXUS CORE" });
        this.Asistentes = [];
    }

    
    addAsistente({
        dtAsistente,
        callback,
    }: {
        dtAsistente: iAsistente;
        callback: (error: string | false) => void;
    }): void {
        try {
            let asistente = new Cl_mAsistente(dtAsistente);
            
            
            if (!asistente.asistenteOk) {
                console.error("MODELO - Asistente no válido para agregar");
                callback("El asistente no es correcto");
                return;
            }

            console.log("MODELO - Agregando asistente:", dtAsistente.nombre);
            
            this.db.addRecord({
                tabla: this.tbAsistente,
                registroAlias: dtAsistente.correo,
                object: asistente,
                callback: ({ objects: Asistentes, error }) => {
                    if (error) {
                        console.error("MODELO - Error al agregar en BD:", error);
                        callback(error);
                        return;
                    }
                    
                    try {
                        this.llenarAsistentes(Asistentes);
                        this.sincronizarWebStorage();
                        console.log("MODELO - Asistente agregado exitosamente");
                        callback(false);
                    } catch (syncError) {
                        console.error("MODELO - Error al sincronizar:", syncError);
                        callback("Error al sincronizar datos");
                    }
                }
            });
        } catch (error) {
            console.error("MODELO - Error inesperado en addAsistente:", error);
            callback("Error interno del sistema");
        }
    }

    editAsistente({
        dtAsistente,
        callback,
    }: {
        dtAsistente: iAsistente;
        callback: (error: string | false) => void;
    }): void {
        try {
            let asistente = new Cl_mAsistente(dtAsistente);
            
            if (!asistente.asistenteOk) {
                console.error("MODELO - Asistente no válido para editar");
                callback("El asistente no es correcto");
                return;
            }

            console.log("MODELO - Editando asistente:", dtAsistente.nombre);
            
            this.db.editRecord({
                tabla: this.tbAsistente,
                object: asistente,
                callback: ({ objects: Asistentes, error }) => {
                    if (error) {
                        console.error("MODELO - Error al editar en BD:", error);
                        callback(error);
                        return;
                    }
                    
                    try {
                        console.log("MODELO - Cambios guardados en BD exitosamente");
                        
                        // Actualizar array local con datos de BD
                        this.llenarAsistentes(Asistentes);
                        this.sincronizarWebStorage();
                        
                        console.log("MODELO - Asistente editado y sincronizado");
                        callback(false);
                        
                    } catch (syncError) {
                        console.error("MODELO - Error al sincronizar después de editar:", syncError);
                        callback("Error al sincronizar datos después de editar");
                    }
                }
            });
        } catch (error) {
            console.error("MODELO - Error inesperado en editAsistente:", error);
            callback("Error interno del sistema");
        }
    }

    deleteAsistente({
        nombre,
        callback,
    }: {        
        nombre: string;
        callback: (error: string | false) => void; 
    }): void {
        try {
            console.log("MODELO - Iniciando eliminación de asistente:", nombre);
        
            // Validacion: Verificar que el nombre no esté vacio
            if (!nombre || nombre.trim() === "") {
                console.error("Error - Nombre inválido para eliminación");
                callback("El nombre del asistente está vacío.");
                return;
            }

            const nombreTrim = nombre.trim();
            console.log("🔍 Buscando asistente con nombre:", nombreTrim);

            let indice = this.Asistentes.findIndex((a) => a.nombre === nombreTrim);

            // Verificar si el asistente existe
            if (indice === -1) {
                console.error("Asistente no encontrado:", nombreTrim);
                console.log("Asistentes disponibles:", this.Asistentes.map(a => a.nombre));
                callback(`el Asistente con Nombre ${nombreTrim} no existe.`);
                return;
            }

            // Eliminar al asistente
            this.db.deleteRecord({
                tabla: this.tbAsistente,
                object: this.Asistentes[indice],
                callback: ({ objects: Asistentes, error }) => {
                    if (error) {
                        console.error("MODELO - Error al eliminar de BD:", error);
                        callback(error);
                        return;
                    }
                    
                    try {
                        this.llenarAsistentes(Asistentes);
                        this.sincronizarWebStorage();
                        console.log("MODELO - Asistente eliminado exitosamente");
                        callback(false);
                    } catch (syncError) {
                        console.error("MODELO - Error al sincronizar después de eliminar:", syncError);
                        callback("Error al sincronizar datos después de eliminar");
                    }
                }
            });
        } catch (error) {
            console.error("MODELO - Error inesperado en deleteAsistente:", error);
            callback("Error interno del sistema");
        }
    }

    generarReporte(): iResultadoReporte[] {
        const totalAsistentes = this.Asistentes.length;
        const existeAsistentes = totalAsistentes > 0;
        const totalRegistrados = this.Asistentes.filter(a => a.estado === 'asistente').length;
        const cntInvitadosSinConfirmar = this.Asistentes.filter(a => a.tipo === 'otro' && a.estado === 'invitado').length;
        const porcentajeSinConfirmar = totalAsistentes > 0 ? (cntInvitadosSinConfirmar / totalAsistentes) * 100 : 0;
        const cntPorTipo: { [key: string]: number } = {};
        const tasaAsistentePorTipo: { [key: string]: number } = {};
        const nombresAsistentes: string[] = this.Asistentes.map(a => a.nombre);    

        this.Asistentes.forEach(a => {
            if (!cntPorTipo[a.tipo]) cntPorTipo[a.tipo] = 0;
            cntPorTipo[a.tipo]++;
            if (!tasaAsistentePorTipo[a.tipo]) tasaAsistentePorTipo[a.tipo] = 0;
            if (a.estado === 'asistente') tasaAsistentePorTipo[a.tipo]++;
        });

        for (let tipo in tasaAsistentePorTipo) {
            if (cntPorTipo[tipo] > 0) {
                tasaAsistentePorTipo[tipo] = (tasaAsistentePorTipo[tipo] / cntPorTipo[tipo]) * 100;
            }
        }

        return [{
            totalAsistentes,
            existeAsistentes,
            totalRegistrados,
            cntInvitadosSinConfirmar,
            porcentajeSinConfirmar,
            cntPorTipo,
            tasaAsistentePorTipo,
            nombresAsistentes
        }];
    }   

    dtAsistente(): iAsistente[] {
        console.log("MODELO - dtAsistente llamado - Retornando:", this.Asistentes.length, "Asistentes");
        console.log("MODELO - Contenido actual:", this.Asistentes.map(a => `${a.nombre} (${a.estado})`));
        const result = this.Asistentes.map((a) => a.toJSON());
        console.log("MODELO - dtAsistente() retornando array:", result.length, "elementos");
        return result;
    }

    Asistente(nombre: string): Cl_mAsistente | null {
        const nombreNorm = nombre.trim().toLowerCase();
        let Asistente = this.Asistentes.find((a) => a.nombre.trim().toLowerCase() === nombreNorm);
        return Asistente ? Asistente : null;
    }

    cargar(callback: (error: string | false) => void): void {
        try {
            console.log("MODELO - Cargando Asistentes desde la base de datos...");
            
            // PRIMERO: Cargar desde Web Storage como respaldo
            const datosLocales = this.cargarDesdeWebStorage();

            this.db.listRecords({
                tabla: this.tbAsistente,
                callback: ({ objects, error }: iResultAsistentes) => {
                    if (error) {
                        console.warn("MODELO - Error al cargar desde BD, usando Web Storage:", error);
                        
                        try {
                            // Si falla la BD, usar datos locales de Web Storage
                            if (datosLocales.Asistentes.length > 0) {
                                this.llenarAsistentes(datosLocales.Asistentes);
                                console.log("MODELO - Datos cargados desde Web Storage como respaldo");
                                callback(false);
                            } else {
                                console.log("MODELO - No hay datos locales disponibles.");
                                this.llenarAsistentes([]);
                                callback(false);
                            }
                        } catch (fallbackError) {
                            console.error("MODELO - Error al cargar datos de fallback:", fallbackError);
                            callback("Error al cargar datos de respaldo");
                        }
                    } else {
                        try {
                            console.log("MODELO - Asistentes cargados desde BD:", objects?.length || 0);
                            this.llenarAsistentes(objects || []);
                            this.sincronizarWebStorage();
                            console.log("MODELO - Datos de BD cargados y sincronizados");
                            callback(false);
                        } catch (loadError) {
                            console.error("MODELO - Error al procesar datos de BD:", loadError);
                            callback("Error al procesar datos de la base de datos");
                        }
                    }
                }
            });
        } catch (error) {
            console.error("MODELO - Error inesperado en cargar:", error);
            callback("Error interno del sistema al cargar datos");
        }
    }

    llenarAsistentes(Asistentes: iAsistente[]): void {
        this.Asistentes = [];
        Asistentes.forEach((asistente: iAsistente) => 
            this.Asistentes.push(new Cl_mAsistente(asistente))
        );
    }

    // Métodos para persistencia Web Storage
    private guardarEnWebStorage(resultadosReporte?: iResultadoReporte[]): void {
        try {
            const datos = {
                Asistentes: this.Asistentes.map(a => a.toJSON()),
                reporte: resultadosReporte || null,
                timestamp: Date.now()
            };

            localStorage.setItem('sistemaAsistentes_webStorage', JSON.stringify(datos));
            console.log("WEB STORAGE - Datos guardados exitosamente");
        } catch (error) {
            console.error("WEB STORAGE - Error al guardar datos:", error);
        }
    }

    private cargarDesdeWebStorage(): { Asistentes: iAsistente[]; reporte?: iResultadoReporte[]} {
        try {
            const datosStr = localStorage.getItem('sistemaAsistentes_webStorage');
            if (datosStr) {
                const datos = JSON.parse(datosStr);
                console.log("WEB STORAGE - Datos cargados:", datos.Asistentes?.length, "Asistentes");
                return {
                    Asistentes: datos.Asistentes || [],
                    reporte: datos.reporte || null
                };
            }
        } catch (error) {
            console.error("WEB STORAGE - Error al cargar datos:", error);
        }
        return { Asistentes: [] };
    }

    private sincronizarWebStorage(): void {
        try {
            if (this.Asistentes.length > 0) {
                this.guardarEnWebStorage();
            }
        } catch (error) {
            console.error("WEB STORAGE - Error al sincronizar datos:", error);
        }
    }

    limpiarWebStorage(): void {
        try {
            localStorage.removeItem('sistemaAsistentes_webStorage');
            console.log("WEB STORAGE - Datos eliminados exitosamente");
        } catch (error) {
            console.error("WEB STORAGE - Error al limpiar datos:", error);
        }
    }
}