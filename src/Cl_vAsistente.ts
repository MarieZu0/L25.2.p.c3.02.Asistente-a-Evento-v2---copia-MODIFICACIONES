import Cl_mAsistente, { iAsistente } from "./Cl_mAsistente.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
import { opcionFicha } from "./tools/core.tools.js";

declare global {
    interface Window {
        editarAsistente: (nombre: string) => void;
        eliminarAsistente: (nombre: string) => void;
    }
}
export default class Cl_vAsistente extends Cl_vGeneral {
    private inNombre: HTMLInputElement;
    private inTelefono: HTMLInputElement;
    private inCorreo: HTMLInputElement;
    private inTipo: HTMLSelectElement;
    private inEstado: HTMLSelectElement;
    private inObservacion: HTMLInputElement;
    private inEvento: HTMLInputElement;
    private btAgregar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private lblOpcion: HTMLLabelElement | null = null;
    private asistente: Cl_mAsistente;
    private opcion: opcionFicha | null;
    private divAsistente: HTMLDivElement;

    constructor() {
        super({ formName: "asistente" });
        this.opcion = null;
        this.asistente = new Cl_mAsistente({
            id: 0,
            creadoEl: new Date().toISOString(),
            alias: "",
            nombre: "",
            telefono: "",
            correo: "",
            tipo: "", 
            estado: "",
            observacion: "",
            evento: "",
        });

        this.inNombre = this.crearHTMLInputElement("inNombre", {
            oninput: () => {
                this.inNombre.value = this.asistente.nombre = this.inNombre.value.toUpperCase().trim();
                this.refresh();
            },
            refresh: () => 
            (this.inNombre.style.borderColor = this.asistente.NombreOk ? "" : "red"),
        });

        this.inTelefono = this.crearHTMLInputElement("inTelefono", {
            oninput: () => {
                this.asistente.telefono = this.inTelefono.value.trim();
                this.refresh();
            },
            refresh: () => 
            (this.inTelefono.style.borderColor = this.asistente.TelefonoOk ? "" : "red"),
        });

        this.inCorreo = this.crearHTMLInputElement("inCorreo", {
            oninput: () => {
                this.asistente.correo = this.inCorreo.value.trim().toLowerCase();
                this.refresh();
            },
            refresh: () => 
            (this.inCorreo.style.borderColor = this.asistente.CorreoOk ? "" : "red"),
        });

        this.inTipo = this.crearHTMLElement("inTipo", {
            type: tHTMLElement.SELECT,
            onchange: () => {
                this.asistente.tipo = this.inTipo.value.trim();
                this.refresh();
            },
            refresh: () => (this.inTipo.style.borderColor = this.asistente.asistenteOk ? "" : "red"),
        }) as HTMLSelectElement;

        this.inEstado = this.crearHTMLElement("inEstado", {
            type: tHTMLElement.SELECT,
            onchange: () => {
                this.asistente.estado = this.inEstado.value.trim();
                this.refresh();
            },
            refresh: () => (this.inEstado.style.borderColor = this.asistente.asistenteOk ? "" : "red"),
        }) as HTMLSelectElement;

        this.inObservacion = this.crearHTMLInputElement("inObservacion", {
            oninput: () => {
                this.asistente.observacion = this.inObservacion.value.trim();
                this.refresh();
            },
            refresh: () => 
            (this.inObservacion.style.borderColor = this.asistente.asistenteOk ? "" : "red"),
        });

        this.inEvento = this.crearHTMLInputElement("inEvento", {
            oninput: () => {
                this.asistente.evento = this.inEvento.value.trim();
                this.refresh();
            },
            refresh: () => 
            (this.inEvento.style.borderColor = this.asistente.asistenteOk ? "" : "red"),
        });

        this.btAgregar = this.crearHTMLButtonElement("btAgregar", {
            onclick: () => this.agregar(),
            refresh: () => {
                this.btAgregar.disabled = this.asistente.asistenteOk !== true;
                
                this.btAgregar.textContent = this.opcion === opcionFicha.edit ? "Actualizar" : "Agregar";
                console.log("🔄 Botón disabled:", this.btAgregar.disabled, "Opción:", this.opcion);
            },
        });

        this.btCancelar = this.crearHTMLButtonElement("btCancelar", {
            onclick: () => this.controlador!.activarVista({ vista: "vEvento" }),
        });

        this.divAsistente = this.crearHTMLElement("divAsistente", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarAsistente(),
        }) as HTMLDivElement;
    }


    agregar() {
        console.log("VISTA - Procesando Asistente... Opción:", this.opcion);
        
        if (!this.asistente.asistenteOk) {
            console.log("VISTA - Validación fallida");
            alert("Por favor complete todos los campos requeridos correctamente.");
            return;
        }
        
        const esEdicion = this.opcion === opcionFicha.edit;
        console.log(`VISTA - Validaciones pasadas, ${esEdicion ? 'actualizando' : 'agregando'} Asistente...`);
        
        if (esEdicion) {
            // Modo edición
            this.controlador!.editAsistente({
                dtAsistente: this.asistente.toJSON(),
                callback: (error: string | boolean) => {
                    if (!error) {
                        console.log(" VISTA - Asistente actualizado exitosamente");
                        alert(" Asistente actualizado exitosamente");
                        
                        // Regresar a la vista principal
                        this.controlador!.activarVista({ vista: "vEvento" });
                    } else {
                        console.log("VISTA - Error al actualizar Asistente:", error);
                        alert(`Error: ${error}`);
                    }
                },
            });
        } else {
            // Modo agregar
            this.controlador!.addAsistente({
                dtAsistente: this.asistente.toJSON(),
                callback: (error: string | boolean) => {
                    if (!error) {
                        console.log(" VISTA - Asistente agregado exitosamente");
                        alert(" Asistente agregado exitosamente");

                        // Limpiar inputs después de guardar
                        this.limpiarFormulario();
                        
                        // Actualizar tabla
                        this.mostrarAsistente();
                        this.refresh();
                    } else {
                        console.log("VISTA - Error al agregar Asistente:", error);
                        alert(`Error: ${error}`);
                    }
                },
            });
        }
    }

    
    private limpiarFormulario(): void {
        this.asistente.nombre = "";
        this.asistente.telefono = "";
        this.asistente.correo = "";
        this.asistente.tipo = "";
        this.asistente.estado = "";
        this.asistente.observacion = "";
        this.asistente.evento = "";

        this.inNombre.value = "";
        this.inTelefono.value = "";
        this.inCorreo.value = "";
        this.inTipo.value = "";  
        this.inEstado.value = "";  
        this.inObservacion.value = "";
        this.inEvento.value = "";
    }

    mostrarAsistente() {
        this.divAsistente.innerHTML = "";
        let asistentes = this.controlador?.dtAsistente;
        console.log("📋 Vista recibe asistentes:", asistentes);

        if (!asistentes || asistentes.length === 0) {
            this.divAsistente.innerHTML = `
                <table style="width: 100%; border-collapse: collapse; margin: 10px 0;">
                    <thead>
                        <tr style="background-color: #f0f0f0;">
                            <th style="border: 1px solid #ddd; padding: 8px;">Nombre</th>
                            <th style="border: 1px solid #ddd; padding: 8px;">Teléfono</th>
                            <th style="border: 1px solid #ddd; padding: 8px;">Correo</th>
                            <th style="border: 1px solid #ddd; padding: 8px;">Tipo</th>
                            <th style="border: 1px solid #ddd; padding: 8px;">Estado</th>
                            <th style="border: 1px solid #ddd; padding: 8px;">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="6" style="text-align: center; color: #666; padding: 20px; border: 1px solid #ddd;">
                                No hay asistentes registrados
                            </td>
                        </tr>
                    </tbody>
                </table>
            `;
            return;
        }

        // Crear tabla HTML
        const tablaHTML = `
            <table style="width: 100%; border-collapse: collapse; margin: 10px 0;">
                <thead>
                    <tr style="background-color: #f0f0f0;">
                        <th style="border: 1px solid #ddd; padding: 8px;">Nombre</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">Teléfono</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">Correo</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">Tipo</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">Estado</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    ${asistentes.map((asistente: iAsistente, index: number) => `
                        <tr>
                            <td style="border: 1px solid #ddd; padding: 8px;">${asistente.nombre}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${asistente.telefono}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${asistente.correo}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${asistente.tipo}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">${asistente.estado}</td>
                            <td style="border: 1px solid #ddd; padding: 8px;">
                                <button 
                                    onclick="window.editarAsistente('${asistente.nombre}')"
                                    style="margin: 2px; padding: 4px 8px; background-color: #4CAF50; color: white; border: none; cursor: pointer; border-radius: 4px;">
                                    Editar
                                </button>
                                <button 
                                    onclick="window.eliminarAsistente('${asistente.nombre}')"
                                    style="margin: 2px; padding: 4px 8px; background-color: #f44336; color: white; border: none; cursor: pointer; border-radius: 4px;">
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        this.divAsistente.innerHTML = tablaHTML;


        // Configurar funciones globales
        window.editarAsistente = (nombre: string) => this.editarAsistente(nombre);
        window.eliminarAsistente = (nombre: string) => this.eliminarAsistente(nombre);
    }

   
    eliminarAsistente(nombre: string) {
        console.log("🗑️ Eliminando Asistente:", nombre);
        
        if (!nombre || nombre.trim() === "") {
            console.error(" Error: Nombre del Asistente está vacío");
            alert("Error: Nombre del Asistente está vacío.");
            return;
        }

        if (confirm(`¿Está seguro de eliminar el asistente "${nombre}"?\\n\\nEsta acción no se puede deshacer.`)) {
            console.log(" Usuario confirmó eliminación del Asistente:", nombre);
            
            this.controlador?.deleteAsistente({
                nombre: nombre.trim(),
                callback: (error) => {
                    if (error) {
                        console.error("Error al eliminar Asistente:", error);
                        alert(`No se pudo eliminar el asistente "${nombre}".\\n\\nError: ${error}`);
                    } else {
                        console.log(" Asistente eliminado exitosamente:", nombre);
                        alert(`Asistente "${nombre}" eliminado exitosamente.`);
                        this.mostrarAsistente();
                    }
                },
            });
        }
    }


    editarAsistente(nombre: string) {
        let asistente = this.controlador?.Asistente(nombre);
        if (asistente) {
            console.log("Activando modo editar para:", asistente.nombre);
            
            this.controlador?.activarVista({
                vista: "asistente",
                opcion: opcionFicha.edit,
                objeto: asistente,
            });
        } else {
            console.error("No se encontró el Asistente:", nombre);
            alert(`No se encontró el asistente "${nombre}"`);
        }
    }

    
    show({
        ver = false,
        Asistente = new Cl_mAsistente({
            id: 0,
            creadoEl: new Date().toISOString(),
            alias: "",
            nombre: "",
            telefono: "",
            correo: "",
            tipo: "",
            estado: "",
            observacion: "",
            evento: "",
        }),
        opcion,
    }: { 
        ver?: boolean; 
        Asistente?: iAsistente | Cl_mAsistente; 
        opcion?: opcionFicha
    } = {
        ver: false,
        Asistente: new Cl_mAsistente({
            id: 0,
            creadoEl: new Date().toISOString(),
            alias: "",
            nombre: "",
            telefono: "",
            correo: "",
            tipo: "",
            estado: "",
            observacion: "",
            evento: "",
        }),
    }): void {
        super.show({ ver }); 

        
        if (opcion) {
            this.opcion = opcion;
            console.log("VISTA Asistente - Opción establecida:", this.opcion);
        } else if (ver) {
            this.opcion = opcionFicha.add;
            console.log("VISTA Asistente - Opción por defecto: add");
        }

        if (Asistente && this.opcion === opcionFicha.edit) {
            console.log("VISTA Asistente - Cargando datos para edición:", Asistente.nombre);
            
            // Soporta tanto iAsistente como Cl_mAsistente
            this.asistente.nombre = this.inNombre.value = Asistente.nombre;
            this.asistente.telefono = this.inTelefono.value = Asistente.telefono;
            this.asistente.correo = this.inCorreo.value = Asistente.correo;
            this.asistente.tipo = this.inTipo.value = Asistente.tipo;
            this.asistente.estado = this.inEstado.value = Asistente.estado;
            this.asistente.observacion = this.inObservacion.value = Asistente.observacion;
            this.asistente.evento = this.inEvento.value = Asistente.evento;
        } else if (ver && this.opcion === opcionFicha.add) {
            // Limpiar formulario para nuevo asistente
            this.limpiarFormulario();
        }
        
        this.refresh();
    }

    
    resetToAddMode(): void {
        this.opcion = opcionFicha.add;
        this.limpiarFormulario();
        console.log("VISTA Asistente - Reset a modo agregar");
    }
}