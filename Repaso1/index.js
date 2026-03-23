"use strict";
/* Ejercicio 1 — Interfaces

Crear una interface llamada Notificable.

Esta interfaz debe definir métodos relacionados con el envío de
notificaciones.

Luego crear dos clases que implementen esta interfaz:

-   Email
-   SMS

Cada clase debe implementar los métodos definidos en la interfaz.

Los atributos de las clases quedan a elección, siempre que tengan
sentido con el tipo de notificación.

Finalmente, crear instancias de ambas clases y probar el envío de
mensajes. */
Object.defineProperty(exports, "__esModule", { value: true });
var Email_1 = require("./Email");
var SMS_1 = require("./SMS");
var email = new Email_1.Email("agus@gmail.com", "Agus", "Hola, soy Agus y este es un mensaje de prueba.");
email.enviarMensaje();
var sms = new SMS_1.SMS("123456789", "Hola, soy Agus y este es un mensaje de prueba.");
sms.enviarMensaje();
