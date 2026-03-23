"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Email = void 0;
var Email = /** @class */ (function () {
    function Email(direccionEmail, destinatario, mensaje) {
        this.direccionEmail = direccionEmail;
        this.destinatario = destinatario;
        this.mensaje = mensaje;
    }
    Email.prototype.getDireccionEmail = function () {
        return this.direccionEmail;
    };
    Email.prototype.setDireccionEmail = function (direccionEmail) {
        this.direccionEmail = direccionEmail;
    };
    Email.prototype.getDestinatario = function () {
        return this.destinatario;
    };
    Email.prototype.setDestinatario = function (destinatario) {
        this.destinatario = destinatario;
    };
    Email.prototype.getMensaje = function () {
        return this.mensaje;
    };
    Email.prototype.setMensaje = function (mensaje) {
        this.mensaje = mensaje;
    };
    Email.prototype.enviarMensaje = function () {
        console.log("Enviando email a ".concat(this.destinatario, " con el mensaje: ").concat(this.mensaje));
    };
    return Email;
}());
exports.Email = Email;
