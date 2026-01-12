import Cl_mTablaWeb from "./tools/Cl_mTablaWeb.js";
export default class Cl_mAsistente extends Cl_mTablaWeb {
    constructor({ id, creadoEl, alias, nombre, telefono, correo, tipo, estado, observacion, evento }) {
        super({ id, creadoEl, alias });
        this._nombre = "";
        this._telefono = "";
        this._correo = "";
        this._tipo = "";
        this._estado = "";
        this._observacion = "";
        this._evento = "";
        this.nombre = nombre;
        this.telefono = telefono;
        this.correo = correo;
        this.tipo = tipo;
        this.estado = estado;
        this.observacion = observacion;
        this.evento = evento;
    }
    // Getters y Setters
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set telefono(telefono) {
        this._telefono = telefono;
    }
    get telefono() {
        return this._telefono;
    }
    set correo(correo) {
        this._correo = correo;
    }
    get correo() {
        return this._correo;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get tipo() {
        return this._tipo;
    }
    set estado(estado) {
        this._estado = estado;
    }
    get estado() {
        return this._estado;
    }
    set observacion(observacion) {
        this._observacion = observacion;
    }
    get observacion() {
        return this._observacion;
    }
    set evento(evento) {
        this._evento = evento;
    }
    get evento() {
        return this._evento;
    }
    // Validaciones
    get NombreOk() {
        return this.nombre.length > 2;
    }
    get TelefonoOk() {
        const operadores = ["0412", "0422", "0416", "0426", "0414", "0424"];
        return (this._telefono.length === 11 &&
            operadores.includes(this._telefono.substring(0, 4)) &&
            !isNaN(+this._telefono));
    }
    get CorreoOk() {
        return this.correo.length > 5 && this.correo.includes('@');
    }
    get ObservacionOk() {
        return this.observacion.length >= 0;
    }
    get asistenteOk() {
        return this.NombreOk && this.TelefonoOk && this.CorreoOk && this.ObservacionOk;
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { nombre: this.nombre, telefono: this.telefono, correo: this.correo, tipo: this.tipo, estado: this.estado, observacion: this.observacion, evento: this.evento });
    }
}
