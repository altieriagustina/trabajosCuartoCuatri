"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SMS = void 0;
var SMS = /** @class */ (function () {
    function SMS(numeroTelefono, mensaje) {
        this.numeroTelefono = numeroTelefono;
        this.mensaje = mensaje;
    }
    SMS.prototype.getNumeroTelefono = function () {
        return this.numeroTelefono;
    };
    SMS.prototype.setNumeroTelefono = function (numeroTelefono) {
        this.numeroTelefono = numeroTelefono;
    };
    SMS.prototype.getMensaje = function () {
        return this.mensaje;
    };
    SMS.prototype.setMensaje = function (mensaje) {
        this.mensaje = mensaje;
    };
    SMS.prototype.enviarMensaje = function () {
        console.log("Enviando SMS al n\u00FAmero ".concat(this.numeroTelefono, " con el mensaje: ").concat(this.mensaje));
    };
    return SMS;
}());
exports.SMS = SMS;
