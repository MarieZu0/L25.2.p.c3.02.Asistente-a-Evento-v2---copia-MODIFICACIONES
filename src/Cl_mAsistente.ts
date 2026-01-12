import Cl_mTablaWeb, { iTablaWeb } from "./tools/Cl_mTablaWeb.js";

export interface iAsistente {
    id: number | null;
    creadoEl: string | null;
    alias: string | null;
    nombre: string;
    telefono: string;
    correo: string;
    tipo: string;
    estado: string;
    observacion: string;
    evento: string;
}

export default class Cl_mAsistente extends Cl_mTablaWeb {
    private _nombre: string = "";
    private _telefono: string = "";
    private _correo: string = "";
    private _tipo: string = "";
    private _estado: string = "";
    private _observacion: string = "";
    private _evento: string = "";

    constructor({ id, creadoEl, alias, nombre, telefono, correo, tipo, estado, observacion, evento }: iAsistente) {
        super({ id, creadoEl, alias });
        this.nombre = nombre;
        this.telefono = telefono;
        this.correo = correo;
        this.tipo = tipo;
        this.estado = estado;
        this.observacion = observacion;
        this.evento = evento;
    }

    // Getters y Setters
    set nombre(nombre: string) {
        this._nombre = nombre;
    }
    get nombre(): string {
        return this._nombre;
    }

    set telefono(telefono: string) {
        this._telefono = telefono;
    }
    get telefono(): string {
        return this._telefono;
    }

    set correo(correo: string) {
        this._correo = correo;
    }
    get correo(): string {
        return this._correo;
    }

    set tipo(tipo: string) {
        this._tipo = tipo;
    }
    get tipo(): string {
        return this._tipo;
    }

    set estado(estado: string) {
        this._estado = estado;
    }
    get estado(): string {
        return this._estado;
    }

    set observacion(observacion: string) {
        this._observacion = observacion;
    }
    get observacion(): string {
        return this._observacion;
    }

    set evento(evento: string) {
        this._evento = evento;
    }
    get evento(): string {
        return this._evento;
    }

    // Validaciones
    get NombreOk(): boolean {
        return this.nombre.length > 2;
    }
    
    get TelefonoOk(): boolean {
        const operadores = ["0412", "0422", "0416", "0426", "0414", "0424"];
        return (
            this._telefono.length === 11 && 
            operadores.includes(this._telefono.substring(0, 4)) &&
            !isNaN(+this._telefono)
        );
    }
    
    get CorreoOk(): boolean {
        return this.correo.length > 5 && this.correo.includes('@');
    }
    
    get ObservacionOk(): boolean {
        return this.observacion.length >= 0;
    }

    get asistenteOk(): boolean {
        return this.NombreOk && this.TelefonoOk && this.CorreoOk && this.ObservacionOk;
    }

    toJSON(): iAsistente {
        return {
            ...super.toJSON(),
            nombre: this.nombre,
            telefono: this.telefono,
            correo: this.correo,
            tipo: this.tipo,
            estado: this.estado,
            observacion: this.observacion,
            evento: this.evento,
        };
    }
}